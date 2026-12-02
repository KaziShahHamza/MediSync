// server/services/emergencyEmailService.js

// Sends emergency health alerts through the unified HTTPS email service.
// Validates recipients, builds alert content, and returns delivery results.

import { buildEmailContent } from "../utils/emergency/emergencyEmail.js";
import { sendEmail } from "./emailService.js";

// Sends an emergency email to all valid emergency contacts using BCC.
export async function sendEmergencyEmails({
  recipients,
  type,
  triggerData,
  userName,
  pronouns,
}) {
  // Keep only non-empty, unique email addresses from the provided recipients.
  const validRecipients = [
    ...new Set(
      (recipients || [])
        .filter((recipient) => typeof recipient === "string")
        .map((recipient) => recipient.trim())
        .filter(Boolean),
    ),
  ];

  // Skip delivery when no emergency contacts with email addresses are available.
  if (validRecipients.length === 0) {
    return {
      sent: false,
      recipients: [],
      failedRecipients: [],
      results: [],
      reason: "No emergency contacts with email addresses were found.",
    };
  }

  const email = buildEmailContent(type, {
    ...triggerData,
    userName,
    pronouns,
  });

  try {
    // Send one email while keeping all emergency contacts hidden in BCC.
    const info = await sendEmail({
      bcc: validRecipients,
      subject: email.subject,
      text: email.text,
    });

    return {
      sent: true,
      recipients: validRecipients,
      failedRecipients: [],
      results: validRecipients.map((recipient) => ({
        recipient,
        success: true,
        messageId: info.messageId,
        provider: info.provider,
      })),
    };
  } catch (error) {
    console.error("Failed to send emergency email:", error);

    // Return delivery failure information without crashing the calling request.
    return {
      sent: false,
      recipients: [],
      failedRecipients: validRecipients,
      results: validRecipients.map((recipient) => ({
        recipient,
        success: false,
        error: error.message,
      })),
    };
  }
}
