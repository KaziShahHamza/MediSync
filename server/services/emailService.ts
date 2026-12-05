// server/services/emailService.ts

// Sends transactional emails over HTTPS using Resend with Brevo fallback.
// Avoids SMTP port blocks on free hosting tiers and requires no custom domain.

const RESEND_API_URL = "https://api.resend.com/emails";
const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";
const REQUEST_TIMEOUT_MS = 10000;

export interface SendEmailInput {
  to?: string | string[];
  bcc?: string | string[];
  subject: string;
  text?: string;
  html?: string;
}

export interface SendEmailResult {
  provider: "resend" | "brevo";
  messageId: string;
}

interface NormalizedEmailMessage {
  to: string[];
  bcc: string[];
  subject: string;
  text?: string;
  html?: string;
}

interface ParsedSender {
  name: string;
  email: string;
  formatted: string;
}

// Normalizes a single email or list of emails into unique trimmed addresses.
function normalizeEmails(input: string | string[] | undefined): string[] {
  const list = Array.isArray(input) ? input : input ? [input] : [];
  return [
    ...new Set(
      list
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean),
    ),
  ];
}

// Parses "Display Name <user@example.com>" or "user@example.com" into parts.
function parseSender(
  rawFrom: string | undefined,
  fallbackName: string,
  fallbackEmail: string,
): ParsedSender {
  const value = typeof rawFrom === "string" ? rawFrom.trim() : "";
  const match = value.match(/^(.*?)\s*<([^<>]+)>$/);

  if (match) {
    const name = match[1].replace(/^["']|["']$/g, "").trim() || fallbackName;
    const email = match[2].trim() || fallbackEmail;
    return { name, email, formatted: `${name} <${email}>` };
  }

  if (value && value.includes("@")) {
    return {
      name: fallbackName,
      email: value,
      formatted: `${fallbackName} <${value}>`,
    };
  }

  return {
    name: fallbackName,
    email: fallbackEmail,
    formatted: `${fallbackName} <${fallbackEmail}>`,
  };
}

// Reads an error message from a failed HTTPS provider response.
async function readProviderError(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as {
      message?: string;
      error?: string;
    };
    return data?.message || data?.error || JSON.stringify(data);
  } catch {
    return response.statusText || "Unknown provider error";
  }
}

// Sends an email via the Resend HTTPS API.
async function sendWithResend({
  to,
  bcc,
  subject,
  text,
  html,
}: NormalizedEmailMessage): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured.");
  }

  const sender = parseSender(
    process.env.RESEND_FROM_EMAIL || process.env.EMAIL_FROM,
    "MediSync",
    "onboarding@resend.dev",
  );

  // Resend requires a non-empty `to` field even when recipients are in `bcc`.
  const resolvedTo = to.length > 0 ? to : [sender.email];

  const payload = {
    from: sender.formatted,
    to: resolvedTo,
    subject,
    ...(bcc.length > 0 ? { bcc } : {}),
    ...(text ? { text } : {}),
    ...(html ? { html } : {}),
  };

  const response = await fetch(RESEND_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    const message = await readProviderError(response);
    throw new Error(`Resend API error (${response.status}): ${message}`);
  }

  const data = (await response.json()) as { id?: string };
  return {
    provider: "resend",
    messageId: data?.id || "",
  };
}

// Sends an email via the Brevo transactional HTTPS API.
async function sendWithBrevo({
  to,
  bcc,
  subject,
  text,
  html,
}: NormalizedEmailMessage): Promise<SendEmailResult> {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("BREVO_API_KEY is not configured.");
  }

  const sender = parseSender(
    process.env.BREVO_FROM_EMAIL || process.env.EMAIL_FROM,
    "MediSync",
    "noreply@medisync.app",
  );

  // Brevo requires at least one recipient in `to` even for BCC-only alerts.
  const resolvedTo = (to.length > 0 ? to : [sender.email]).map((email) => ({
    email,
  }));

  const payload = {
    sender: { name: sender.name, email: sender.email },
    to: resolvedTo,
    subject,
    ...(bcc.length > 0
      ? { bcc: bcc.map((email) => ({ email })) }
      : {}),
    ...(text ? { textContent: text } : {}),
    ...(html ? { htmlContent: html } : {}),
  };

  const response = await fetch(BREVO_API_URL, {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    const message = await readProviderError(response);
    throw new Error(`Brevo API error (${response.status}): ${message}`);
  }

  const data = (await response.json()) as { messageId?: string };
  return {
    provider: "brevo",
    messageId: data?.messageId || "",
  };
}

// Returns true when at least one HTTPS email provider key is configured.
export function isEmailConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() || process.env.BREVO_API_KEY?.trim(),
  );
}

// Sends an email via Resend first, falling back to Brevo if Resend fails.
export async function sendEmail({
  to = [],
  bcc = [],
  subject,
  text,
  html,
}: SendEmailInput): Promise<SendEmailResult> {
  const normalizedTo = normalizeEmails(to);
  const normalizedBcc = normalizeEmails(bcc);

  if (normalizedTo.length === 0 && normalizedBcc.length === 0) {
    throw new Error("At least one email recipient is required.");
  }

  if (!subject || (!text && !html)) {
    throw new Error("Email subject and body content are required.");
  }

  const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());
  const hasBrevo = Boolean(process.env.BREVO_API_KEY?.trim());

  if (!hasResend && !hasBrevo) {
    throw new Error(
      "Email service is not configured. Set RESEND_API_KEY or BREVO_API_KEY.",
    );
  }

  const message: NormalizedEmailMessage = {
    to: normalizedTo,
    bcc: normalizedBcc,
    subject,
    text,
    html,
  };

  if (hasResend) {
    try {
      return await sendWithResend(message);
    } catch (resendError) {
      if (!hasBrevo) {
        throw resendError;
      }

      const resendMessage =
        resendError instanceof Error ? resendError.message : String(resendError);
      console.warn(
        "Resend email delivery failed; falling back to Brevo:",
        resendMessage,
      );

      try {
        return await sendWithBrevo(message);
      } catch (brevoError) {
        const brevoMessage =
          brevoError instanceof Error ? brevoError.message : String(brevoError);
        throw new Error(`Resend: ${resendMessage} | Brevo: ${brevoMessage}`);
      }
    }
  }

  return sendWithBrevo(message);
}
