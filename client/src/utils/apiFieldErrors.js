// client/src/utils/apiFieldErrors.js

// Maps server 400 Zod validation arrays ({ errors: [{ field, message }] }) into form error maps.
// Keeps forms able to display server-only rejections inline next to the matching input fields.

export function getApiFieldErrors(error, fieldMap = {}) {
  const list = Array.isArray(error?.errors)
    ? error.errors
    : Array.isArray(error?.data?.errors)
      ? error.data.errors
      : [];

  const mapped = {};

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
