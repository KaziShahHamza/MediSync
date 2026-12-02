// server/utils/authCookie.js

// Centralizes JWT session cookie configuration, parsing, and verification helpers.
// Supports both httpOnly session cookies and Authorization Bearer headers.

import jwt from "jsonwebtoken";

export const AUTH_COOKIE_NAME = "medisync_token";
export const JWT_EXPIRES_IN = "7d";
export const AUTH_COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
export const GUEST_JWT_EXPIRES_IN = "2h";
export const GUEST_COOKIE_MAX_AGE_MS = 2 * 60 * 60 * 1000;

// Parses a raw Cookie request header into a key-value map without throwing on malformed values.
export function parseCookies(cookieHeader) {
  const cookies = Object.create(null);

  if (typeof cookieHeader !== "string" || !cookieHeader.trim()) {
    return cookies;
  }

  for (const segment of cookieHeader.split(";")) {
    const separatorIndex = segment.indexOf("=");

    if (separatorIndex <= 0) {
      continue;
    }

    const rawName = segment.slice(0, separatorIndex).trim();
    const rawValue = segment.slice(separatorIndex + 1).trim();

    if (!rawName) {
      continue;
    }

    try {
      cookies[rawName] = decodeURIComponent(rawValue);
    } catch {
      cookies[rawName] = rawValue;
    }
  }

  return cookies;
}

// Builds httpOnly, SameSite=Lax, and environment-aware Secure cookie attributes.
export function buildAuthCookieOptions(
  req,
  { includeMaxAge = true, maxAge = AUTH_COOKIE_MAX_AGE_MS } = {},
) {
  const isSecureRequest =
    process.env.NODE_ENV === "production" || Boolean(req?.secure);

  const options = {
    httpOnly: true,
    secure: isSecureRequest,
    sameSite: "lax",
    path: "/",
  };

  if (includeMaxAge) {
    options.maxAge = maxAge;
  }

  return options;
}

// Issues the signed JWT inside an httpOnly session cookie on the response.
export function setAuthCookie(req, res, token, { maxAge } = {}) {
  res.cookie(
    AUTH_COOKIE_NAME,
    token,
    buildAuthCookieOptions(req, maxAge ? { maxAge } : {}),
  );
}

// Clears the httpOnly session cookie on logout or invalid session recovery.
export function clearAuthCookie(req, res) {
  res.clearCookie(
    AUTH_COOKIE_NAME,
    buildAuthCookieOptions(req, { includeMaxAge: false }),
  );
}

// Extracts a non-placeholder JWT from an Authorization Bearer header when present.
function extractBearerToken(authorizationHeader) {
  if (
    typeof authorizationHeader !== "string" ||
    !authorizationHeader.startsWith("Bearer ")
  ) {
    return null;
  }

  const token = authorizationHeader.slice("Bearer ".length).trim();

  if (!token || token === "null" || token === "undefined") {
    return null;
  }

  return token;
}

// Verifies the session cookie or Bearer JWT and returns the authenticated user ID.
export function verifyRequestUserId(req) {
  const cookies = parseCookies(req?.headers?.cookie);
  const cookieToken = cookies[AUTH_COOKIE_NAME];
  const bearerToken = extractBearerToken(req?.headers?.authorization);

  const candidateTokens = [];

  if (cookieToken) {
    candidateTokens.push(cookieToken);
  }

  if (bearerToken && bearerToken !== cookieToken) {
    candidateTokens.push(bearerToken);
  }

  for (const token of candidateTokens) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (typeof decoded?.id === "string" && decoded.id) {
        return decoded.id;
      }
    } catch {
      // Continue to any remaining token candidate before treating the request as unauthenticated.
    }
  }

  return null;
}
