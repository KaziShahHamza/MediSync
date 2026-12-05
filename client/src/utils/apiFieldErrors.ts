// client/src/utils/apiFieldErrors.ts

// Maps server 400 Zod validation arrays ({ errors: [{ field, message }] }) into form error maps.
// Keeps forms able to display server-only rejections inline next to the matching input fields.

import type { ApiErrorPayload, ApiFieldError } from "../types/api";

interface ErrorWithFields {
  errors?: ApiFieldError[];
  data?: ApiErrorPayload | null;
}

export function getApiFieldErrors(
  error: ErrorWithFields | null | undefined,
  fieldMap: Record<string, string> = {},
): Record<string, string> {
  const list = Array.isArray(error?.errors)
    ? error.errors
    : Array.isArray(error?.data?.errors)
      ? error.data.errors
      : [];

  const mapped: Record<string, string> = {};

  for (const item of list) {
    if (!item?.field || !item?.message) {
      continue;
    }

    const targetKey = fieldMap[item.field] || item.field;

    if (!mapped[targetKey]) {
      mapped[targetKey] = item.message;
    }
  }

  return mapped;
}
