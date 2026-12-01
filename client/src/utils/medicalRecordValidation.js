// client/src/utils/medicalRecordValidation.js

// Validates prescription and medical report upload inputs before Cloudinary upload.
// Enforces title length, file presence, supported image MIME types, and max file size.

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

export function validateMedicalRecordUpload({ title, file, singular }) {
  const trimmedTitle = String(title || "").trim();

  if (!trimmedTitle) {
    return `Please enter a ${singular} title.`;
  }

  if (trimmedTitle.length > 120) {
    return "Document title cannot exceed 120 characters.";
  }

  if (!file) {
    return `Please select an image file for your ${singular}.`;
  }

  if (file.type && !ALLOWED_IMAGE_TYPES.has(file.type.toLowerCase())) {
    return "Only JPG, PNG, or WebP images are supported.";
  }

  if (typeof file.size === "number" && file.size > MAX_UPLOAD_BYTES) {
    return "Selected image exceeds the 15 MB upload limit.";
  }

  return "";
}
