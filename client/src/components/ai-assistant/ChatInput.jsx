// client/src/components/ai-assistant/ChatInput.jsx

// Manages text entry and message submission for the health assistant.
// Validates message content before submission and prevents unsafe payloads.
// Provides keyboard handling, textarea resizing, autofocus, and loading states.

import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";

const MAX_MESSAGE_LENGTH = 350;

// Detects obvious HTML/script payloads and code-like input.
function containsUnsafeContent(value) {
  const normalized = value.toLowerCase();

  const unsafePatterns = [
    /<\s*script\b/i,
    /<\s*\/\s*script\s*>/i,
    /<\s*iframe\b/i,
    /<\s*object\b/i,
    /<\s*embed\b/i,
    /<\s*style\b/i,
    /javascript\s*:/i,
    /vbscript\s*:/i,
    /on[a-z]+\s*=\s*["']/i,
    /<\s*[a-z][^>]*>/i,
    /```[\s\S]*```/i,
  ];

  return unsafePatterns.some((pattern) => pattern.test(normalized));
}

// Removes control characters while preserving normal whitespace and Unicode text.
function sanitizeInput(value) {
  return Array.from(value)
    .filter((char) => {
      const code = char.charCodeAt(0);
      const isPreservedWhitespace =
        code === 0x09 || code === 0x0a || code === 0x0d;

      if (isPreservedWhitespace) {
        return true;
      }

      return code >= 0x20 && code !== 0x7f;
    })
    .join("")
    .slice(0, MAX_MESSAGE_LENGTH);
}

export default function ChatInput({
  disabled = false,
  loading = false,
  initialContent = "",
  onSend,
}) {
  const [content, setContent] = useState(initialContent);
  const [validationError, setValidationError] = useState("");
  const [prevInitialContent, setPrevInitialContent] = useState(initialContent);

  const textareaRef = useRef(null);

  // Syncs composer state during render when a new predefined suggestion arrives.
  if (initialContent !== prevInitialContent) {
    setPrevInitialContent(initialContent);

    if (initialContent) {
      setContent(initialContent);
      setValidationError("");
    }
  }

  // Focuses and resizes the composer when a predefined suggestion is selected.
  useEffect(() => {
    if (!initialContent) {
      return;
    }

    requestAnimationFrame(() => {
      const textarea = textareaRef.current;

      if (!textarea) {
        return;
      }

      textarea.focus();
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 100)}px`;

      const length = textarea.value.length;
      textarea.setSelectionRange(length, length);
    });
  }, [initialContent]);

  // Focuses the message field whenever the input becomes available.
  useEffect(() => {
    if (!disabled && !loading) {
      textareaRef.current?.focus();
    }
  }, [disabled, loading]);

  // Validates the current message before sending it to the context.
  const validateMessage = (value) => {
    const trimmedContent = value.trim();

    if (!trimmedContent) {
      return "Please enter a message.";
    }

    if (trimmedContent.length > MAX_MESSAGE_LENGTH) {
      return `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
    }

    if (containsUnsafeContent(trimmedContent)) {
      return "Please enter a normal health question. Scripts, HTML, and code are not allowed.";
    }

    return "";
  };

  // Validates and sends the current text message.
  const handleSubmit = async () => {
    if (disabled || loading) {
      return;
    }

    const trimmedContent = content.trim();
    const errorMessage = validateMessage(trimmedContent);

    if (errorMessage) {
      setValidationError(errorMessage);
      return;
    }

    setValidationError("");

    try {
      await onSend({
        content: trimmedContent,
      });

      setContent("");

      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    } catch {
      // The chatbot context displays request errors.
    }
  };

  // Sends the message when Enter is pressed without Shift.
  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  };

  // Updates content and dynamically adjusts textarea height.
  const handleInput = (event) => {
    const textarea = event.target;
    const nextValue = sanitizeInput(textarea.value);

    setContent(nextValue);

    if (validationError) {
      setValidationError("");
    }

    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 100)}px`;
  };

  const visibleError = disabled ? "" : validationError;

  const isSubmitDisabled =
    disabled || loading || !content.trim() || Boolean(visibleError);

  return (
    <div>
      <div
        className={`glass-surface mx-auto w-full max-w-[720px] rounded-2xl transition-colors ${
          visibleError
            ? "!border-[var(--color-danger)] focus-within:!border-[var(--color-danger)]"
            : "focus-within:!border-[var(--color-primary)]"
        }`}
      >
        {/* Provides the compact text-only message composition field. */}
        <div className="flex items-end gap-2 px-2 py-0.5">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            disabled={disabled || loading}
            rows={1}
            maxLength={MAX_MESSAGE_LENGTH}
            placeholder="Ask about your health..."
            aria-invalid={Boolean(visibleError)}
            aria-describedby={visibleError ? "chat-input-error" : undefined}
            className="ai-chat-textarea block h-auto max-h-[92px] min-h-[36px] min-w-0 flex-1 resize-none overflow-x-hidden overflow-y-auto border-0 bg-transparent px-2 py-1.5 text-sm leading-5 text-[var(--color-heading)] placeholder:text-[var(--color-muted)] focus:border-0 focus:outline-none focus:ring-0 disabled:cursor-not-allowed disabled:opacity-60"
          />

          {/* Submits the current message. */}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitDisabled}
            className="my-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-45"
            aria-label="Send message"
          >
            {loading ? (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            ) : (
              <Send size={16} strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {/* Displays client-side message validation feedback. */}
      {visibleError && (
        <div
          id="chat-input-error"
          className="mx-auto mt-1.5 max-w-[720px] px-1 text-[11px] font-medium leading-4 text-[var(--color-danger)]"
        >
          {visibleError}
        </div>
      )}

      {/* Displays the current message length without creating additional UI noise. */}
      {!validationError && content.length > MAX_MESSAGE_LENGTH * 0.85 && (
        <p className="mx-auto mt-1 max-w-[720px] px-1 text-right text-[10px] text-[var(--color-muted)]">
          {content.length}/{MAX_MESSAGE_LENGTH}
        </p>
      )}
    </div>
  );
}
