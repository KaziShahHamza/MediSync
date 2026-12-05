// client/src/utils/apiClient.ts

// Centralizes browser API requests with same-origin cookie credentials and error handling.
// Replaces raw fetch() and localStorage token headers across MediSync contexts and hooks.

import type { ApiErrorPayload, ApiFieldError } from "../types/api";

export const UNAUTHORIZED_EVENT = "medisync:unauthorized";

export interface ApiErrorOptions {
  status?: number;
  data?: ApiErrorPayload | null;
}

export interface ApiClientOptions extends Omit<RequestInit, "body" | "headers"> {
  body?: BodyInit | Record<string, unknown> | unknown[] | null;
  headers?: Record<string, string>;
  responseType?: "json" | "blob" | "text";
  skipUnauthorizedEvent?: boolean;
}

// Builds a structured Error carrying HTTP status and parsed response metadata.
export class ApiError extends Error {
  status: number;
  data: ApiErrorPayload | null;
  errors: ApiFieldError[];

  constructor(
    message: string,
    { status = 500, data = null }: ApiErrorOptions = {},
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
    this.errors = Array.isArray(data?.errors) ? data.errors : [];
  }
}

// Determines whether a request body should be JSON-serialized automatically.
function isPlainJsonBody(
  body: ApiClientOptions["body"],
): body is Record<string, unknown> | unknown[] {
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
function resolveUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  return path.startsWith("/") ? path : `/${path}`;
}

// Executes a credentialed API request and returns parsed JSON, text, or a Blob.
export async function apiClient<T = unknown>(
  path: string,
  options: ApiClientOptions = {},
): Promise<T> {
  const {
    body,
    headers: customHeaders = {},
    responseType = "json",
    skipUnauthorizedEvent = false,
    ...fetchOptions
  } = options;

  const headers: Record<string, string> = { ...customHeaders };
  let requestBody: BodyInit | null | undefined;

  if (isPlainJsonBody(body)) {
    if (!headers["Content-Type"] && !headers["content-type"]) {
      headers["Content-Type"] = "application/json";
    }
    requestBody = JSON.stringify(body);
  } else {
    requestBody = body;
  }

  const response = await fetch(resolveUrl(path), {
    ...fetchOptions,
    credentials: "include",
    headers,
    body: requestBody,
  });

  if (!response.ok) {
    const errorData = (await response.json().catch(() => null)) as
      | ApiErrorPayload
      | null;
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
    return (await response.blob()) as T;
  }

  if (responseType === "text") {
    return (await response.text()) as T;
  }

  if (response.status === 204) {
    return null as T;
  }

  return (await response.json().catch(() => null)) as T;
}

export default apiClient;
