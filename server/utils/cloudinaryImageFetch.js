// server/utils/cloudinaryImageFetch.js

// Validates and downloads medical document images strictly from HTTPS Cloudinary upload URLs.
// Prevents SSRF, open redirects, slowloris hangs, and oversized image memory exhaustion.

import axios from "axios";

const ALLOWED_CLOUDINARY_HOST = "res.cloudinary.com";
const MAX_URL_LENGTH = 2048;
export const IMAGE_FETCH_TIMEOUT_MS = 10_000;
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
]);

// Creates an Error with an HTTP status code safe to expose to API callers.
function createSafeHttpError(status, message) {
  const error = new Error(message);
  error.status = status;
  error.expose = true;

  return error;
}

// Verifies that an image URL points strictly to an uploaded HTTPS asset on res.cloudinary.com.
export function parseCloudinaryImageUrl(imageUrl) {
  if (typeof imageUrl !== "string") {
    throw createSafeHttpError(400, "A valid Cloudinary image URL is required.");
  }

  const trimmedUrl = imageUrl.trim();

  if (!trimmedUrl || trimmedUrl.length > MAX_URL_LENGTH) {
    throw createSafeHttpError(400, "Invalid medical document image URL.");
  }

  let parsedUrl;

  try {
    parsedUrl = new URL(trimmedUrl);
  } catch {
    throw createSafeHttpError(400, "Invalid medical document image URL.");
  }

  // Enforce HTTPS on the default port with no embedded credentials.
  if (
    parsedUrl.protocol !== "https:" ||
    parsedUrl.hostname.toLowerCase() !== ALLOWED_CLOUDINARY_HOST ||
    Boolean(parsedUrl.username || parsedUrl.password) ||
    (parsedUrl.port !== "" && parsedUrl.port !== "443")
  ) {
    throw createSafeHttpError(
      400,
      "Medical document images must be hosted on HTTPS Cloudinary.",
    );
  }

  let decodedPathname;

  try {
    decodedPathname = decodeURIComponent(parsedUrl.pathname);
  } catch {
    throw createSafeHttpError(400, "Invalid medical document image URL path.");
  }

  const rawSegments = parsedUrl.pathname.split("/").filter(Boolean);
  const decodedSegments = decodedPathname.split("/").filter(Boolean);

  // Require /<cloud_name>/image/upload/<asset...> and block path traversal or /image/fetch/.
  const hasTraversal =
    rawSegments.some((seg) => seg === "." || seg === "..") ||
    decodedSegments.some((seg) => seg === "." || seg === "..");

  if (
    hasTraversal ||
    rawSegments.length < 4 ||
    !/^[a-z0-9_-]+$/i.test(rawSegments[0]) ||
    rawSegments[1] !== "image" ||
    rawSegments[2] !== "upload"
  ) {
    throw createSafeHttpError(
      400,
      "Medical document image URL must reference a Cloudinary image upload.",
    );
  }

  parsedUrl.hash = "";

  return parsedUrl.toString();
}

// Returns true when parsedUrl passes strict HTTPS Cloudinary upload validation.
export function isValidCloudinaryImageUrl(imageUrl) {
  try {
    parseCloudinaryImageUrl(imageUrl);

    return true;
  } catch {
    return false;
  }
}

// Downloads a validated Cloudinary image with strict redirect, timeout, size, and MIME guards.
export async function fetchCloudinaryImage(imageUrl) {
  const safeUrl = parseCloudinaryImageUrl(imageUrl);

  let response;

  try {
    response = await axios.get(safeUrl, {
      responseType: "arraybuffer",
      timeout: IMAGE_FETCH_TIMEOUT_MS,
      maxContentLength: MAX_IMAGE_BYTES,
      maxBodyLength: MAX_IMAGE_BYTES,
      maxRedirects: 0,
    });
  } catch (error) {
    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      throw createSafeHttpError(
        504,
        "Timed out while downloading medical document image.",
      );
    }

    if (
      typeof error.message === "string" &&
      (error.message.includes("maxContentLength") ||
        error.message.includes("maxBodyLength"))
    ) {
      throw createSafeHttpError(
        413,
        "Medical document image exceeds the 10 MB size limit.",
      );
    }

    throw createSafeHttpError(
      400,
      "Unable to retrieve medical document image from Cloudinary.",
    );
  }

  const buffer = Buffer.from(response.data);

  if (buffer.byteLength === 0) {
    throw createSafeHttpError(400, "Downloaded medical document image is empty.");
  }

  if (buffer.byteLength > MAX_IMAGE_BYTES) {
    throw createSafeHttpError(
      413,
      "Medical document image exceeds the 10 MB size limit.",
    );
  }

  const rawMimeType = response.headers?.["content-type"]
    ?.split(";")[0]
    ?.trim()
    ?.toLowerCase();
  const normalizedMimeType =
    rawMimeType === "image/jpg" ? "image/jpeg" : rawMimeType || "image/jpeg";

  if (!ALLOWED_IMAGE_MIME_TYPES.has(normalizedMimeType)) {
    throw createSafeHttpError(
      400,
      "Unsupported medical document image format.",
    );
  }

  return {
    buffer,
    mimeType: normalizedMimeType,
  };
}
