// client/src/components/ai-assistant/AssistantChat.jsx

// Renders the active assistant conversation, mobile drawer bar, and compact composer.
// Hides the redundant chat title bar on desktop while keeping the language toggle accessible.

import { useState } from "react";
import { PanelLeft, X } from "lucide-react";

import { DEFAULT_MESSAGE_LIMIT } from "../../utils/chatbotHelpers";

import AiLanguageToggle from "../common/AiLanguageToggle";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import ChatEmptyState from "./ChatEmptyState";

export default function AssistantChat({
  currentChat,
  loadingChat = false,
  loadingChats = false,
  sending = false,
  error = "",
  errorDismissed = false,
  setErrorDismissed,
  conversationLimitReached = false,
  currentUserMessageCount = 0,
  suggestedPrompt = "",
  messagesContainerRef,
  onOpenSidebar,
  onSuggestion,
  onSendMessage,
}) {
  const [aiLanguage, setAiLanguage] = useState("en");

  return (
    <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-[var(--color-surface)]">
      {/* Mobile-only compact chat header with drawer trigger and language toggle. */}
      <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-[var(--color-border)] px-3.5 lg:hidden">
        <div className="flex min-w-0 items-center gap-2.5">
          {onOpenSidebar && (
            <button
              type="button"
              onClick={onOpenSidebar}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-muted)] text-[var(--color-secondary)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              aria-label="Open chat history"
            >
              <PanelLeft size={17} />
            </button>
          )}

          <span className="truncate text-sm font-semibold text-[var(--color-heading)]">
            {currentChat?.title || "MediSync AI Assistant"}
          </span>
        </div>

        <AiLanguageToggle
          value={aiLanguage}
          onChange={setAiLanguage}
          disabled={sending}
        />
      </div>

      {/* Displays assistant errors when present. */}
      {error && !errorDismissed && (
        <div className="flex shrink-0 items-start gap-3 border-b border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] px-4 py-2.5 text-sm text-[var(--color-danger)] sm:px-6">
          <p className="min-w-0 flex-1 leading-5">{error}</p>

          <button
            type="button"
            onClick={() => setErrorDismissed(true)}
            className="shrink-0 rounded-md p-1 text-[var(--color-danger)] opacity-75 transition hover:opacity-100"
            aria-label="Dismiss error"
            title="Dismiss"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Displays the active conversation or empty state. */}
      <div
        ref={messagesContainerRef}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[var(--color-bg)]"
      >
        {loadingChat || loadingChats ? (
          <div className="flex h-full items-center justify-center px-6">
            <div className="text-sm text-[var(--color-muted)]">
              Loading conversation...
            </div>
          </div>
        ) : currentChat?.messages?.length > 0 ? (
          <div className="mx-auto w-full max-w-[720px] px-4 py-5 sm:px-6 sm:py-6">
            <div className="space-y-5">
              {currentChat.messages.map((message) => (
                <ChatMessage
                  key={message._id || message.createdAt}
                  message={message}
                />
              ))}

              {/* Shows the assistant typing state directly below the optimistic user message. */}
              {sending && (
                <ChatMessage
                  message={{
                    role: "assistant",
                    content: "",
                    createdAt: new Date().toISOString(),
                  }}
                  loading
                />
              )}
            </div>
          </div>
        ) : (
          <ChatEmptyState onSuggestion={onSuggestion} />
        )}
      </div>

      {/* Compact fixed message composer at the bottom of the workspace. */}
      <div className="shrink-0 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto w-full max-w-[720px] px-3.5 py-2 sm:px-6 sm:py-2.5">
          {conversationLimitReached && (
            <div className="mb-2 rounded-xl border border-[var(--color-border-accent)] bg-[var(--color-panel)] px-3 py-1.5 text-center">
              <p className="text-xs font-semibold text-[var(--color-heading)]">
                This chat has reached its {DEFAULT_MESSAGE_LIMIT}-message limit.
                Create a new chat to continue.
              </p>
            </div>
          )}

          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className="text-xs text-[var(--color-muted)]">
              {conversationLimitReached
                ? "Create a new chat to continue."
                : `${currentUserMessageCount}/${DEFAULT_MESSAGE_LIMIT} messages used`}
            </p>

            {/* Desktop language toggle kept compact right above the composer. */}
            <div className="hidden lg:block">
              <AiLanguageToggle
                value={aiLanguage}
                onChange={setAiLanguage}
                disabled={sending}
              />
            </div>
          </div>

          <ChatInput
            disabled={!currentChat || loadingChat || conversationLimitReached}
            loading={sending}
            initialContent={suggestedPrompt}
            onSend={(payload) =>
              onSendMessage({ ...payload, language: aiLanguage })
            }
          />

          <p className="mt-1.5 text-center text-xs leading-4 text-[var(--color-danger)]">
            MediSync Health Assistant provides general health information and is
            not an alternative for a doctor.
          </p>
        </div>
      </div>
    </section>
  );
}
