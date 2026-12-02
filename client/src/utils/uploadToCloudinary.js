// client/src/utils/uploadToCloudinary.js

// Compresses images client-side via HTML5 Canvas before uploading to Cloudinary.
// Centralizes unsigned Cloudinary uploads with presets tuned per MediSync image type.

import apiClient from "./apiClient";

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

let currentUserRole = null;

// Syncs the authenticated user's role so demo/guest upload guards run pre-upload.
export function setCurrentUserRole(role) {
  currentUserRole = role || null;
}

// Compression presets balancing visual/OCR clarity against upload payload size.
export const IMAGE_UPLOAD_PRESETS = {
  medicalDocument: { maxDimension: 1800, quality: 0.82 },
  medicine: { maxDimension: 1200, quality: 0.8 },
  profilePhoto: { maxDimension: 512, quality: 0.8 },
};

// Loads an image File into an HTMLImageElement and revokes its object URL afterward.
function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(image);
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Unable to decode image for compression."));
    };

    image.src = objectUrl;
  });
}

// Replaces the file extension with .jpg when converting to compressed JPEG output.
function toJpegFileName(originalName = "upload.jpg") {
  const baseName = originalName.replace(/\.[^/.]+$/, "");
  return `${baseName || "upload"}.jpg`;
}

// Resizes and compresses an image file in the browser using an offscreen Canvas.
export async function compressImageFile(
  file,
  { maxDimension = 1800, quality = 0.82 } = {},
) {
  if (
    !file ||
    !file.type?.startsWith("image/") ||
    file.type === "image/gif" ||
    file.type === "image/svg+xml" ||
    typeof document === "undefined"
  ) {
    return file;
  }

  try {
    const image = await loadImageFromFile(file);
    const longestSide = Math.max(image.width, image.height);
    const scale = longestSide > maxDimension ? maxDimension / longestSide : 1;

    const targetWidth = Math.max(1, Math.round(image.width * scale));
    const targetHeight = Math.max(1, Math.round(image.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return file;
    }

    // Fill with white before drawing so transparent PNGs convert cleanly to JPEG.
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, targetWidth, targetHeight);
    ctx.drawImage(image, 0, 0, targetWidth, targetHeight);

    const blob = await new Promise((resolve) => {
      canvas.toBlob(resolve, "image/jpeg", quality);
    });

    if (!blob) {
      return file;
    }

    // Keep the original file if no downscaling occurred and compression did not shrink it.
    if (scale === 1 && blob.size >= file.size) {
      return file;
    }

    return new File([blob], toJpegFileName(file.name), {
      type: "image/jpeg",
      lastModified: Date.now(),
    });
  } catch {
    // Fall back to the original file so browser Canvas quirks never block uploads.
    return file;
  }
}

// Compresses an image with the selected preset and uploads it directly to Cloudinary.
export async function uploadToCloudinary(
  file,
  {
    folder,
    preset = "medicalDocument",
    errorMessage = "Failed to upload image.",
  } = {},
) {
  if (!file) {
    throw new Error("No image file provided.");
  }

  if (currentUserRole === "demo") {
    throw new Error(
      "Demo accounts are read-only. Create a free account or start a guest session to upload images.",
    );
  }

  if (currentUserRole === "guest") {
    await apiClient("/api/auth/guest/upload-allowance");
  }

  if (!CLOUD_NAME || !UPLOAD_PRESET) {
    throw new Error("Cloudinary configuration is missing.");
  }

  const compressionOptions =
    typeof preset === "string"
      ? IMAGE_UPLOAD_PRESETS[preset] || IMAGE_UPLOAD_PRESETS.medicalDocument
      : preset;

  const optimizedFile = await compressImageFile(file, compressionOptions);

  const formData = new FormData();
  formData.append("file", optimizedFile);
  formData.append("upload_preset", UPLOAD_PRESET);

  if (folder) {
    formData.append("folder", folder);
  }

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    {
      method: "POST",
      body: formData,
    },
  );

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data?.error?.message || errorMessage);
  }

  return {
    secureUrl: data.secure_url,
    publicId: data.public_id,
    data,
  };
}
