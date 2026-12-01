// server/utils/fieldEncryption.js

// Provides backwards-compatible AES-256-GCM field encryption using node:crypto.
// Supplies a Mongoose plugin that encrypts writes and decrypts document and lean() reads.

import crypto from "node:crypto";

export const ENCRYPTION_PREFIX = "enc:v1:";

const ALGORITHM = "aes-256-gcm";
const IV_BYTE_LENGTH = 12;
const AUTH_TAG_BYTE_LENGTH = 16;
const KEY_BYTE_LENGTH = 32;
const HKDF_SALT = "medisync-field-encryption-salt-v1";
const PRIMARY_HKDF_INFO = "medisync-aes-256-gcm-v1";
const FALLBACK_HKDF_INFO = "medisync-jwt-fallback-aes-256-gcm-v1";

let warnedMissingDedicatedKey = false;

// Derives or decodes a 32-byte AES-256 key from hex, base64, or passphrase material.
export function deriveEncryptionKey(rawSecret, info = PRIMARY_HKDF_INFO) {
  if (Buffer.isBuffer(rawSecret)) {
    if (rawSecret.length !== KEY_BYTE_LENGTH) {
      throw new Error("Encryption key buffer must be exactly 32 bytes.");
    }
    return rawSecret;
  }

  if (typeof rawSecret !== "string" || !rawSecret.trim()) {
    throw new Error(
      "FIELD_ENCRYPTION_KEY (or JWT_SECRET fallback) must be configured.",
    );
  }

  const trimmed = rawSecret.trim();

  if (/^[0-9a-fA-F]{64}$/.test(trimmed)) {
    return Buffer.from(trimmed, "hex");
  }

  if (/^[A-Za-z0-9+/]{43}=$/.test(trimmed)) {
    const decoded = Buffer.from(trimmed, "base64");
    if (decoded.length === KEY_BYTE_LENGTH) {
      return decoded;
    }
  }

  return Buffer.from(
    crypto.hkdfSync(
      "sha256",
      Buffer.from(trimmed, "utf8"),
      HKDF_SALT,
      info,
      KEY_BYTE_LENGTH,
    ),
  );
}

// Resolves the active encryption key and any fallback decryption key for seamless rotation.
function resolveKeyRing(explicitKey) {
  if (explicitKey !== undefined) {
    const key = deriveEncryptionKey(explicitKey, PRIMARY_HKDF_INFO);
    return { primaryKey: key, decryptionKeys: [key] };
  }

  const configuredKey = process.env.FIELD_ENCRYPTION_KEY?.trim();
  const jwtFallbackSecret = process.env.JWT_SECRET?.trim();

  if (configuredKey) {
    const primaryKey = deriveEncryptionKey(configuredKey, PRIMARY_HKDF_INFO);
    const decryptionKeys = [primaryKey];

    if (jwtFallbackSecret && jwtFallbackSecret !== configuredKey) {
      decryptionKeys.push(
        deriveEncryptionKey(jwtFallbackSecret, FALLBACK_HKDF_INFO),
      );
    }

    return { primaryKey, decryptionKeys };
  }

  if (jwtFallbackSecret) {
    if (process.env.NODE_ENV === "production" && !warnedMissingDedicatedKey) {
      warnedMissingDedicatedKey = true;
      console.warn(
        "FIELD_ENCRYPTION_KEY is not set; using HKDF-derived key from JWT_SECRET. Configure a dedicated FIELD_ENCRYPTION_KEY in production.",
      );
    }

    const fallbackKey = deriveEncryptionKey(
      jwtFallbackSecret,
      FALLBACK_HKDF_INFO,
    );
    return { primaryKey: fallbackKey, decryptionKeys: [fallbackKey] };
  }

  throw new Error(
    "FIELD_ENCRYPTION_KEY (or JWT_SECRET fallback) must be configured.",
  );
}

// Checks whether a string already matches the enc:v1:<iv>:<tag>:<ciphertext> envelope.
export function isEncryptedText(value) {
  if (typeof value !== "string" || !value.startsWith(ENCRYPTION_PREFIX)) {
    return false;
  }

  const parts = value.slice(ENCRYPTION_PREFIX.length).split(":");
  if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) {
    return false;
  }

  const iv = Buffer.from(parts[0], "base64");
  const authTag = Buffer.from(parts[1], "base64");

  return (
    iv.length === IV_BYTE_LENGTH && authTag.length === AUTH_TAG_BYTE_LENGTH
  );
}

// Encrypts a non-empty plaintext string with AES-256-GCM while keeping empty/null values intact.
export function encryptText(value, explicitKey) {
  if (value === null || value === undefined || typeof value !== "string") {
    return value;
  }

  if (value === "" || isEncryptedText(value)) {
    return value;
  }

  const { primaryKey } = resolveKeyRing(explicitKey);
  const iv = crypto.randomBytes(IV_BYTE_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, primaryKey, iv, {
    authTagLength: AUTH_TAG_BYTE_LENGTH,
  });

  const ciphertext = Buffer.concat([
    cipher.update(value, "utf8"),
    cipher.final(),
  ]);
  const authTag = cipher.getAuthTag();

  return `${ENCRYPTION_PREFIX}${iv.toString("base64")}:${authTag.toString("base64")}:${ciphertext.toString("base64")}`;
}

// Decrypts an enc:v1 payload or returns legacy unencrypted plaintext unchanged.
export function decryptText(value, explicitKey) {
  if (
    value === null ||
    value === undefined ||
    typeof value !== "string" ||
    value === ""
  ) {
    return value;
  }

  if (!value.startsWith(ENCRYPTION_PREFIX)) {
    return value;
  }

  const parts = value.slice(ENCRYPTION_PREFIX.length).split(":");
  if (parts.length !== 3) {
    throw new Error("Invalid encrypted field envelope.");
  }

  const iv = Buffer.from(parts[0], "base64");
  const authTag = Buffer.from(parts[1], "base64");
  const ciphertext = Buffer.from(parts[2], "base64");

  if (
    iv.length !== IV_BYTE_LENGTH ||
    authTag.length !== AUTH_TAG_BYTE_LENGTH
  ) {
    throw new Error("Invalid encrypted field IV or authentication tag length.");
  }

  const { decryptionKeys } = resolveKeyRing(explicitKey);

  for (const key of decryptionKeys) {
    try {
      const decipher = crypto.createDecipheriv(ALGORITHM, key, iv, {
        authTagLength: AUTH_TAG_BYTE_LENGTH,
      });
      decipher.setAuthTag(authTag);

      const decrypted = Buffer.concat([
        decipher.update(ciphertext),
        decipher.final(),
      ]);
      return decrypted.toString("utf8");
    } catch {
      // Try the next candidate key if rotation fallback is configured.
    }
  }

  throw new Error("Failed to authenticate or decrypt encrypted medical field.");
}

// Normalizes optional trimming before encrypting a Mongoose field value.
export function encryptField(value, { trim = false } = {}) {
  if (value === null || value === undefined || typeof value !== "string") {
    return value;
  }

  if (isEncryptedText(value)) {
    return value;
  }

  const normalized = trim ? value.trim() : value;
  return normalized ? encryptText(normalized) : "";
}

// Safely decrypts a Mongoose field value while avoiding full-collection read crashes on corrupt data.
export function decryptField(value) {
  if (
    value === null ||
    value === undefined ||
    typeof value !== "string" ||
    value === ""
  ) {
    return value;
  }

  try {
    return decryptText(value);
  } catch (error) {
    console.error("Medical field decryption failed:", error.message);
    return "";
  }
}

// Transforms a potentially nested dotted path inside a plain object when its leaf is a string.
function transformNestedPath(target, segments, transformFn) {
  let current = target;

  for (let index = 0; index < segments.length - 1; index += 1) {
    current = current?.[segments[index]];
    if (!current || typeof current !== "object") {
      return;
    }
  }

  const leafKey = segments[segments.length - 1];
  if (current && typeof current === "object" && typeof current[leafKey] === "string") {
    current[leafKey] = transformFn(current[leafKey]);
  }
}

// Encrypts configured paths across direct, $set, and $setOnInsert Mongoose update payloads.
function encryptUpdatePayload(update, normalizedFields) {
  if (!update || typeof update !== "object" || Array.isArray(update)) {
    return;
  }

  const buckets = [update, update.$set, update.$setOnInsert].filter(
    (bucket) => bucket && typeof bucket === "object",
  );

  for (const { path, segments, trim } of normalizedFields) {
    const encryptFn = (raw) => encryptField(raw, { trim });

    for (const bucket of buckets) {
      if (typeof bucket[path] === "string") {
        bucket[path] = encryptFn(bucket[path]);
      }
      if (segments.length > 1) {
        transformNestedPath(bucket, segments, encryptFn);
      }
    }
  }
}

// Decrypts configured paths in-place on plain objects returned by Mongoose .lean() queries.
function decryptLeanDocument(item, normalizedFields) {
  if (!item || typeof item !== "object" || item.$__ != null) {
    return;
  }

  for (const { segments } of normalizedFields) {
    transformNestedPath(item, segments, decryptField);
  }
}

// Registers getters, setters, update hooks, and .lean() decryption hooks on a Mongoose schema.
export function applyEncryptedFields(schema, fields = []) {
  const normalizedFields = fields.map((entry) =>
    typeof entry === "string"
      ? { path: entry, segments: entry.split("."), trim: false }
      : {
          path: entry.path,
          segments: entry.path.split("."),
          trim: Boolean(entry.trim),
        },
  );

  schema.set("toJSON", { getters: true, virtuals: false });
  schema.set("toObject", { getters: true, virtuals: false });

  for (const { path, trim } of normalizedFields) {
    const schemaType = schema.path(path);
    if (schemaType && !path.includes(".")) {
      schemaType.get(decryptField);
      schemaType.set((value) => encryptField(value, { trim }));
    }
  }

  schema.pre(["findOneAndUpdate", "updateOne", "updateMany"], function () {
    encryptUpdatePayload(this.getUpdate(), normalizedFields);
  });

  schema.post(["find", "findOne", "findOneAndUpdate"], function (result) {
    if (Array.isArray(result)) {
      for (const item of result) {
        decryptLeanDocument(item, normalizedFields);
      }
      return;
    }

    decryptLeanDocument(result, normalizedFields);
  });
}
