// client/src/components/ai-assistant/ChatMessage.jsx

// Renders individual user and assistant chat messages with timestamps.
// Formats assistant Markdown (lists, bold, headings) and clickable WhatsApp phone links.

import { Bot, User } from "lucide-react";
import { m as Motion } from "motion/react";

import { openEmergencyWhatsApp } from "../../utils/emergencyWhatsApp";
import { formatDateAndTime } from "../../utils/formatDateTime";

// Matches common Bangladesh mobile number formats.
const PHONE_REGEX =
  /(?:\+?880[\s-]?1[3-9][\s-]?\d{2}[\s-]?\d{6}|01[3-9][\s-]?\d{2}[\s-]?\d{6})/g;

// Converts recognized phone numbers in plain text into clickable WhatsApp actions.
function renderPhoneLinks(text, keyPrefix) {
  if (!text) {
    return null;
  }

  const parts = [];
  let lastIndex = 0;

  for (const match of text.matchAll(PHONE_REGEX)) {
    const phone = match[0];
    const start = match.index;

    if (start > lastIndex) {
      parts.push(text.slice(lastIndex, start));
    }

    parts.push(
      <button
        key={`${keyPrefix}-${phone}-${start}`}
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

// Renders inline **bold** segments alongside clickable WhatsApp phone links.
function renderInlineContent(text, keyPrefix) {
  const segments = String(text || "").split(/(\*\*[^*]+\*\*)/g);

  return segments.map((segment, index) => {
    if (
      segment.startsWith("**") &&
      segment.endsWith("**") &&
      segment.length > 4
    ) {
      return (
        <strong
          key={`${keyPrefix}-b-${index}`}
          className="font-semibold text-[var(--color-heading)]"
        >
          {renderPhoneLinks(segment.slice(2, -2), `${keyPrefix}-b-${index}`)}
        </strong>
      );
    }

    return (
      <span key={`${keyPrefix}-t-${index}`}>
        {renderPhoneLinks(segment, `${keyPrefix}-t-${index}`)}
      </span>
    );
  });
}

// Formats assistant Markdown blocks (headings, bullet/numbered lists, paragraphs).
function AssistantMarkdown({ content }) {
  const lines = String(content || "").split(/\r?\n/);
  const blocks = [];
  let currentList = null;

  function flushList() {
    if (currentList && currentList.items.length > 0) {
      blocks.push(currentList);
    }
    currentList = null;
  }

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      continue;
    }

    if (/^[-*•]\s+/.test(line)) {
      if (!currentList || currentList.ordered) {
        flushList();
        currentList = { type: "list", ordered: false, items: [] };
      }
      currentList.items.push(line.replace(/^[-*•]\s+/, ""));
    } else if (/^\d+\.\s+/.test(line)) {
      if (!currentList || !currentList.ordered) {
        flushList();
        currentList = { type: "list", ordered: true, items: [] };
      }
      currentList.items.push(line.replace(/^\d+\.\s+/, ""));
    } else if (/^#{1,3}\s+/.test(line)) {
      flushList();
      blocks.push({ type: "heading", content: line.replace(/^#{1,3}\s+/, "") });
    } else {
      flushList();
      blocks.push({ type: "paragraph", content: line });
    }
  }
  flushList();

  return (
    <div className="space-y-2.5">
      {blocks.map((block, blockIndex) => {
        if (block.type === "heading") {
          return (
            <h4
              key={`h-${blockIndex}`}
              className="pt-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]"
            >
              {renderInlineContent(block.content, `h-${blockIndex}`)}
            </h4>
          );
        }

        if (block.type === "list") {
          return (
            <ul key={`l-${blockIndex}`} className="space-y-1.5">
              {block.items.map((item, itemIndex) => (
                <li
                  key={`li-${blockIndex}-${itemIndex}`}
                  className="flex items-start gap-2.5"
                >
                  {block.ordered ? (
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[11px] font-semibold text-[var(--color-primary)]">
                      {itemIndex + 1}
                    </span>
                  ) : (
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]" />
                  )}

                  <span className="min-w-0 flex-1">
                    {renderInlineContent(item, `li-${blockIndex}-${itemIndex}`)}
                  </span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={`p-${blockIndex}`}>
            {renderInlineContent(block.content, `p-${blockIndex}`)}
          </p>
        );
      })}
    </div>
  );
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

        <div className="glass-surface rounded-2xl rounded-tl-md px-4 py-3.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--color-primary)] [animation-delay:-0.3s]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--color-primary)] [animation-delay:-0.15s]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--color-primary)]" />
          </div>
        </div>
      </div>
    );
  }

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
              ? "rounded-tr-md border border-white/25 bg-[#2563EB]/85 text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.35)]"
              : "glass-surface rounded-tl-md text-[var(--color-text)]"
          }`}
        >
          {isUser ? (
            <div className="whitespace-pre-wrap break-words">
              {message.content}
            </div>
          ) : (
            <div className="break-words">
              <AssistantMarkdown content={message.content} />
            </div>
          )}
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
