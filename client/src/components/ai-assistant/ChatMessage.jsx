// client/src/components/ai-assistant/ChatMessage.jsx

// Renders individual user and assistant text messages with timestamps.
// Uses semantic Light/Dark tokens, gradient user bubbles, and clickable WhatsApp numbers.

import { Bot, User } from "lucide-react";
import { m as Motion } from "motion/react";

import { openEmergencyWhatsApp } from "../../utils/emergencyWhatsApp";
import { formatDateAndTime } from "../../utils/formatDateTime";

// Converts assistant phone numbers into clickable WhatsApp actions.
function renderText(text, isUser) {
  if (!text) {
    return null;
  }

  if (isUser) {
    return text;
  }

  // Matches common Bangladesh mobile number formats.
  const phoneRegex =
    /(?:\+?880[\s-]?1[3-9][\s-]?\d{2}[\s-]?\d{6}|01[3-9][\s-]?\d{2}[\s-]?\d{6})/g;

  const parts = [];
  let lastIndex = 0;

  // Preserves normal text while replacing recognized phone numbers.
  for (const match of text.matchAll(phoneRegex)) {
    const phone = match[0];
    const start = match.index;

    if (start > lastIndex) {
      parts.push(text.slice(lastIndex, start));
    }

    parts.push(
      <button
        key={`${phone}-${start}`}
        type="button"
        onClick={() => openEmergencyWhatsApp(phone)}
        className="font-semibold text-[var(--color-primary)] underline decoration-[var(--color-border-accent)] underline-offset-2 transition hover:text-[var(--color-primary-hover)]"
        title="Message this contact on WhatsApp"
      >
        {phone}
      </button>,
    );

    lastIndex = start + phone.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export default function ChatMessage({ message, loading = false }) {
  const isUser = message.role === "user";

  // Renders the assistant typing state while a response is loading.
  if (loading) {
    return (
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
          <Bot size={18} />
        </div>

        <div className="rounded-2xl rounded-tl-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5 shadow-2xs">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--color-primary)] [animation-delay:-0.3s]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--color-primary)] [animation-delay:-0.15s]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--color-primary)]" />
          </div>
        </div>
      </div>
    );
  }

  // Renders the text message according to its role with subtle arrival motion.
  return (
    <Motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : ""}`}
    >
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
          isUser
            ? "bg-[var(--color-surface-muted)] text-[var(--color-secondary)]"
            : "bg-[var(--color-primary-soft)] text-[var(--color-primary)]"
        }`}
      >
        {isUser ? <User size={18} /> : <Bot size={18} />}
      </div>

      <div
        className={`min-w-0 max-w-[85%] sm:max-w-[78%] ${
          isUser ? "items-end" : "items-start"
        }`}
      >
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed sm:text-[15px] ${
            isUser
              ? "rounded-tr-md bg-[#2563EB] text-white shadow-xs"
              : "rounded-tl-md border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] shadow-2xs"
          }`}
        >
          <div className="whitespace-pre-wrap break-words">
            {renderText(message.content, isUser)}
          </div>
        </div>

        {message.createdAt && (
          <p
            className={`mt-1 px-1 text-xs text-[var(--color-muted)] ${
              isUser ? "text-right" : "text-left"
            }`}
          >
            {formatDateAndTime(message.createdAt, { short: true })}
          </p>
        )}
      </div>
    </Motion.div>
  );
}
