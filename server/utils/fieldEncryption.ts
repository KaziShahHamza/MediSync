// server/utils/fieldEncryption.ts

// Provides backwards-compatible AES-256-GCM field encryption using node:crypto.
// Supplies a Mongoose plugin that encrypts writes and decrypts document and lean() reads.

import crypto from "node:crypto";
import type { Schema } from "mongoose";

export const ENCRYPTION_PREFIX = "enc:v1:";

const ALGORITHM = "aes-256-gcm";
const IV_BYTE_LENGTH = 12;
const AUTH_TAG_BYTE_LENGTH = 16;
const KEY_BYTE_LENGTH = 32;
const HKDF_SALT = "medisync-field-encryption-salt-v1";
const PRIMARY_HKDF_INFO = "medisync-aes-256-gcm-v1";
const FALLBACK_HKDF_INFO = "medisync-jwt-fallback-aes-256-gcm-v1";

let warnedMissingDedicatedKey = false;

export type EncryptionKeyInput = string | Buffer;

export interface EncryptedFieldConfig {
  path: string;
  trim?: boolean;
}

interface NormalizedEncryptedField {
  path: string;
  segments: string[];
  trim: boolean;
}

interface KeyRing {
  primaryKey: Buffer;
  decryptionKeys: Buffer[];
}

// Derives or decodes a 32-byte AES-256 key from hex, base64, or passphrase material.
export function deriveEncryptionKey(
  rawSecret: EncryptionKeyInput,
  info = PRIMARY_HKDF_INFO,
): Buffer {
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
function resolveKeyRing(explicitKey?: EncryptionKeyInput): KeyRing {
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
export function isEncryptedText(value: unknown): boolean {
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
export function encryptText<T>(
  value: T,
  explicitKey?: EncryptionKeyInput,
): T | string {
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
export function decryptText<T>(
  value: T,
  explicitKey?: EncryptionKeyInput,
): T | string {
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
export function encryptField<T>(
  value: T,
  { trim = false }: { trim?: boolean } = {},
): T | string {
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
export function decryptField<T>(value: T): T | string {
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
    const message = error instanceof Error ? error.message : String(error);
    console.error("Medical field decryption failed:", message);
    return "";
  }
}

// Transforms a potentially nested dotted path inside a plain object when its leaf is a string.
function transformNestedPath(
  target: Record<string, unknown>,
  segments: string[],
  transformFn: (value: string) => string,
): void {
  let current: Record<string, unknown> | undefined = target;

  for (let index = 0; index < segments.length - 1; index += 1) {
    const next = current?.[segments[index]];
    if (!next || typeof next !== "object") {
      return;
    }
    current = next as Record<string, unknown>;
  }

  const leafKey = segments[segments.length - 1];
  if (
    current &&
    typeof current === "object" &&
    typeof current[leafKey] === "string"
  ) {
    current[leafKey] = transformFn(current[leafKey] as string);
  }
}

// Encrypts configured paths across direct, $set, and $setOnInsert Mongoose update payloads.
function encryptUpdatePayload(
  update: unknown,
  normalizedFields: NormalizedEncryptedField[],
): void {
  if (!update || typeof update !== "object" || Array.isArray(update)) {
    return;
  }

  const updateRecord = update as Record<string, unknown>;
  const buckets = [
    updateRecord,
    updateRecord.$set,
    updateRecord.$setOnInsert,
  ].filter(
    (bucket): bucket is Record<string, unknown> =>
      Boolean(bucket) && typeof bucket === "object",
  );

  for (const { path, segments, trim } of normalizedFields) {
    const encryptFn = (raw: string) => encryptField(raw, { trim }) as string;

    for (const bucket of buckets) {
      if (typeof bucket[path] === "string") {
        bucket[path] = encryptFn(bucket[path] as string);
      }
      if (segments.length > 1) {
        transformNestedPath(bucket, segments, encryptFn);
      }
    }
  }
}

// Decrypts configured paths in-place on plain objects returned by Mongoose .lean() queries.
function decryptLeanDocument(
  item: unknown,
  normalizedFields: NormalizedEncryptedField[],
): void {
  if (
    !item ||
    typeof item !== "object" ||
    "$__" in (item as Record<string, unknown>)
  ) {
    return;
  }

  const record = item as Record<string, unknown>;
  for (const { segments } of normalizedFields) {
    transformNestedPath(
      record,
      segments,
      (val: string) => decryptField(val) as string,
    );
  }
}

// Registers getters, setters, update hooks, and .lean() decryption hooks on a Mongoose schema.
export function applyEncryptedFields(
  schema: Schema,
  fields: Array<string | EncryptedFieldConfig> = [],
): void {
  const normalizedFields: NormalizedEncryptedField[] = fields.map((entry) =>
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
      schemaType.set((value: unknown) => encryptField(value, { trim }));
    }
  }

  schema.pre(["findOneAndUpdate", "updateOne", "updateMany"], function () {
    encryptUpdatePayload(this.getUpdate(), normalizedFields);
  });

  schema.post(["find", "findOne", "findOneAndUpdate"], function (result: unknown) {
    if (Array.isArray(result)) {
      for (const item of result) {
        decryptLeanDocument(item, normalizedFields);
      }
      return;
    }

    decryptLeanDocument(result, normalizedFields);
  });
}
