// client/src/components/ai-assistant/AssistantSidebar.jsx

// Renders the conversation history sidebar for the health assistant.
// Uses semantic Light/Dark tokens, gradient New Chat CTA, and server-backed quota display.

import { useState } from "react";
import { MessageSquare, Plus, ShieldAlert, Trash2, X } from "lucide-react";

import { DEFAULT_MESSAGE_LIMIT } from "../../utils/chatbotHelpers";

// Formats the conversation's last activity date for compact sidebar display.
function formatChatDate(date) {
  if (!date) return "";

  const value = new Date(date);

  if (Number.isNaN(value.getTime())) {
    return "";
  }

  return value.toLocaleDateString([], {
    day: "numeric",
    month: "short",
  });
}

export default function AssistantSidebar({
  chats = [],
  currentChat,
  loading = false,
  mobile = false,
  dailyChatsCreated = 0,
  dailyChatLimit = 2,
  onSelectChat,
  onNewChat,
  onDeleteChat,
  onClose,
}) {
  const [pendingDeleteChat, setPendingDeleteChat] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const dailyLimitReached = dailyChatsCreated >= dailyChatLimit;
  const remainingDailyChats = Math.max(dailyChatLimit - dailyChatsCreated, 0);

  // Opens the confirmation modal without triggering conversation selection.
  const handleDeleteRequest = (event, chat) => {
    event.stopPropagation();
    setPendingDeleteChat(chat);
  };

  // Executes chat deletion once confirmed in the modal.
  const handleConfirmDelete = async () => {
    if (!pendingDeleteChat || !onDeleteChat || deleting) return;

    setDeleting(true);
    try {
      await onDeleteChat(pendingDeleteChat._id);
      setPendingDeleteChat(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* Renders sidebar heading and mobile close control. */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-[var(--color-border)] px-4 sm:h-16">
        <div>
          <h2 className="text-sm font-bold text-[var(--color-heading)]">
            Health Assistant
          </h2>

          <p className="mt-0.5 text-xs text-[var(--color-muted)]">
            Conversations · {chats.length} of 10
          </p>
        </div>

        {mobile && (
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-muted)] text-[var(--color-muted)] transition hover:text-[var(--color-heading)]"
            aria-label="Close chat history"
          >
            <X size={17} />
          </button>
        )}
      </div>

      {/* Provides the gradient action for starting a new conversation. */}
      <div className="p-3">
        <button
          type="button"
          onClick={onNewChat}
          disabled={dailyLimitReached}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus size={17} />
          New Chat
        </button>

        <div className="mt-2 text-center">
          {dailyLimitReached ? (
            <>
              <p className="text-[11px] font-semibold text-[var(--color-warning)]">
                Daily chat limit reached
              </p>

              <p className="mt-0.5 text-[10px] leading-4 text-[var(--color-muted)]">
                You can create up to {dailyChatLimit} new chats per day.
              </p>
            </>
          ) : dailyChatsCreated > 0 ? (
            <>
              <p className="text-[11px] font-medium text-[var(--color-muted)]">
                {dailyChatsCreated} of {dailyChatLimit} chats created today
              </p>

              <p className="mt-0.5 text-[10px] leading-4 text-[var(--color-primary)]">
                {remainingDailyChats === 1
                  ? "1 new chat remaining today."
                  : `${remainingDailyChats} new chats remaining today.`}
              </p>
            </>
          ) : (
            <p className="text-[10px] leading-4 text-[var(--color-muted)]">
              Up to {dailyChatLimit} new chats per day.
            </p>
          )}
        </div>
      </div>

      {/* Renders loading, empty, or available conversation states. */}
      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
        {loading ? (
          <div className="space-y-2 px-2 py-2">
            {[1, 2, 3].map((item) => (
              <div key={item} className="skeleton h-12 rounded-xl" />
            ))}
          </div>
        ) : chats.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <MessageSquare
              size={22}
              className="mx-auto text-[var(--color-muted)] opacity-60"
            />

            <p className="mt-3 text-sm font-medium text-[var(--color-secondary)]">
              No conversations yet.
            </p>

            <p className="mt-1 text-xs leading-5 text-[var(--color-muted)]">
              Start a new chat to talk with the Health Assistant.
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            {chats.map((chat) => {
              const active = currentChat?._id === chat._id;
              const messageCount = chat.userMessageCount ?? 0;
              const chatLimitReached = messageCount >= DEFAULT_MESSAGE_LIMIT;

              return (
                <div
                  key={chat._id}
                  className={`group flex items-center gap-1 rounded-xl border transition ${
                    active
                      ? "border-[var(--color-border-accent)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]"
                      : "border-transparent text-[var(--color-secondary)] hover:bg-[var(--color-surface)] hover:text-[var(--color-heading)]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectChat(chat._id)}
                    className="flex min-w-0 flex-1 items-center gap-2.5 px-3 py-2.5 text-left"
                  >
                    <MessageSquare
                      size={15}
                      className={`shrink-0 ${
                        active
                          ? "text-[var(--color-primary)]"
                          : "text-[var(--color-muted)]"
                      }`}
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {chat.title || "New Chat"}
                      </p>

                      <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                        {formatChatDate(chat.updatedAt)}
                        {" · "}
                        {messageCount}/{DEFAULT_MESSAGE_LIMIT}{" "}
                        {messageCount === 1 ? "message" : "messages"}
                      </p>

                      {chatLimitReached && (
                        <p className="mt-0.5 text-xs font-semibold text-[var(--color-warning)]">
                          Chat limit reached
                        </p>
                      )}
                    </div>
                  </button>

                  {onDeleteChat && (
                    <button
                      type="button"
                      onClick={(event) => handleDeleteRequest(event, chat)}
                      className="mr-1 rounded-lg p-2 text-[var(--color-muted)] opacity-0 transition hover:bg-[var(--color-danger-soft)] hover:text-[var(--color-danger)] group-hover:opacity-100 focus:opacity-100"
                      aria-label={`Delete ${chat.title || "chat"}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Keeps the emergency guidance visible below conversation history. */}
      <div className="shrink-0 border-t border-[var(--color-border)] p-3">
        <div className="flex items-start gap-2 rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] px-3 py-2.5">
          <ShieldAlert
            size={15}
            className="mt-0.5 shrink-0 text-[var(--color-danger)]"
          />
          <p className="text-xs leading-4 text-[var(--color-danger)]">
            For emergencies or severe symptoms, seek immediate medical care.
          </p>
        </div>
      </div>

      {/* Confirmation modal before permanently deleting a conversation. */}
      {pendingDeleteChat && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-overlay)] p-4 backdrop-blur-[2px]"
          onClick={() => !deleting && setPendingDeleteChat(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-chat-title"
            onClick={(event) => event.stopPropagation()}
            className="glass-modal-panel w-full max-w-sm rounded-2xl border p-5 shadow-2xl"
          >
            <h3
              id="delete-chat-title"
              className="text-base font-bold text-[var(--color-heading)]"
            >
              Delete conversation?
            </h3>

            <p className="mt-1.5 text-sm text-[var(--color-muted)]">
              &ldquo;{pendingDeleteChat.title || "New Chat"}&rdquo; and all of
              its messages will be permanently removed.
            </p>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setPendingDeleteChat(null)}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 py-2 text-xs font-semibold text-[var(--color-heading)] transition hover:border-[var(--color-primary)] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="rounded-xl bg-[var(--color-danger)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--color-danger-hover)] disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
