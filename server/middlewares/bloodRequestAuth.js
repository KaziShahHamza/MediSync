// server/middlewares/bloodRequestAuth.js

// Provides authentication and authorization helpers for blood requests.
// Supports logged-in users (cookie or Bearer JWT) and public management tokens.

import crypto from "crypto";

import { verifyRequestUserId } from "../utils/authCookie.js";
import { normalizeString } from "../utils/blood/bloodRequestHelpers.js";

// Resolves an authenticated user ID when a valid session cookie or JWT is available.
export function getOptionalAuthenticatedUser(req) {
  return verifyRequestUserId(req);
}

// Checks ownership through either account authentication or management token.
export function authorizeBloodRequest(req, request) {
  const authenticatedUserId = getOptionalAuthenticatedUser(req);

  // Allow the request owner to manage their authenticated request.
  if (
    authenticatedUserId &&
    request.user &&
    request.user.toString() === authenticatedUserId
  ) {
    return true;
  }

  const managementToken = normalizeString(req.body?.managementToken);

  // Allow public management using the stored token hash.
  if (
    managementToken &&
    request.managementTokenHash &&
    hashManagementToken(managementToken) === request.managementTokenHash
  ) {
    return true;
  }

  return false;
}

// Hashes public management tokens before comparison or storage.
export function hashManagementToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}
