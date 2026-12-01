// client/src/utils/apiClient.js

// Centralizes browser API requests with same-origin cookie credentials and error handling.
// Replaces raw fetch() and localStorage token headers across MediSync contexts and hooks.

export const UNAUTHORIZED_EVENT = "medisync:unauthorized";

// Builds a structured Error carrying HTTP status and parsed response metadata.
export class ApiError extends Error {
  constructor(message, { status = 500, data = null } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
    this.errors = Array.isArray(data?.errors) ? data.errors : [];
  }
}

// Determines whether a request body should be JSON-serialized automatically.
function isPlainJsonBody(body) {
  if (body === undefined || body === null) {
    return false;
  }

  if (
    typeof body === "string" ||
    body instanceof FormData ||
    body instanceof Blob ||
    body instanceof URLSearchParams ||
    body instanceof ArrayBuffer
  ) {
    return false;
  }

  return typeof body === "object";
}

// Resolves a relative API path without altering absolute URLs.
function resolveUrl(path) {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  return path.startsWith("/") ? path : `/${path}`;
}

// Executes a credentialed API request and returns parsed JSON or a Blob.
export async function apiClient(path, options = {}) {
  const {
    body,
    headers: customHeaders = {},
    responseType = "json",
    skipUnauthorizedEvent = false,
    ...fetchOptions
  } = options;

  const headers = { ...customHeaders };
  let requestBody = body;

  if (isPlainJsonBody(body)) {
    if (!headers["Content-Type"] && !headers["content-type"]) {
      headers["Content-Type"] = "application/json";
    }
    requestBody = JSON.stringify(body);
  }

  const response = await fetch(resolveUrl(path), {
    ...fetchOptions,
    credentials: "include",
    headers,
    body: requestBody,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const errorMessage =
      errorData?.errors?.[0]?.message ||
      errorData?.message ||
      `Request failed with status ${response.status}.`;

    if (
      response.status === 401 &&
      !skipUnauthorizedEvent &&
      typeof window !== "undefined"
    ) {
      window.dispatchEvent(new CustomEvent(UNAUTHORIZED_EVENT));
    }

    throw new ApiError(errorMessage, {
      status: response.status,
      data: errorData,
    });
  }

  if (responseType === "blob") {
    return response.blob();
  }

  if (responseType === "text") {
    return response.text();
  }

  if (response.status === 204) {
    return null;
  }

  return response.json().catch(() => null);
}

export default apiClient;
