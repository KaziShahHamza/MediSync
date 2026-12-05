// server/middlewares/sanitizeMongo.ts

// Strips MongoDB operator keys ($ and .) and prototype-pollution keys from requests.
// Compatible with Express 5 read-only req.query getters via property redefinition.

import type { NextFunction, Request, Response } from "express";

const BLOCKED_OBJECT_KEYS = new Set(["__proto__", "constructor", "prototype"]);

// Returns true when an object key could trigger NoSQL operator or prototype injection.
function isUnsafeKey(key: string): boolean {
  return (
    BLOCKED_OBJECT_KEYS.has(key) || key.includes("$") || key.includes(".")
  );
}

// Recursively clones plain objects and arrays while dropping unsafe keys.
export function sanitizeMongoPayload<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeMongoPayload(item)) as unknown as T;
  }

  if (
    value === null ||
    typeof value !== "object" ||
    value instanceof Date ||
    Buffer.isBuffer(value)
  ) {
    return value;
  }

  const sanitized: Record<string, unknown> = {};

  for (const [key, nestedValue] of Object.entries(value)) {
    if (isUnsafeKey(key)) {
      continue;
    }

    sanitized[key] = sanitizeMongoPayload(nestedValue);
  }

  return sanitized as T;
}

// Express 5 middleware that sanitizes req.body, req.params, and req.query.
export default function sanitizeMongo(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  if (req.body && typeof req.body === "object") {
    req.body = sanitizeMongoPayload(req.body);
  }

  if (req.params && typeof req.params === "object") {
    req.params = sanitizeMongoPayload(req.params);
  }

  const currentQuery = req.query;

  if (currentQuery && typeof currentQuery === "object") {
    Object.defineProperty(req, "query", {
      value: sanitizeMongoPayload(currentQuery),
      writable: true,
      enumerable: true,
      configurable: true,
    });
  }

  next();
}
