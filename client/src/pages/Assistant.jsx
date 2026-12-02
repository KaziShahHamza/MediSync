// client/src/pages/Assistant.jsx

// Renders the AI health assistant workspace with responsive sidebar and animated mobile drawer.
// Delegates assistant state and conversation behavior to the useAssistant hook.
// Uses semantic Light/Dark surfaces and motion/react for smooth mobile drawer transitions.

import { AnimatePresence, m as Motion } from "motion/react";

import { useAssistant } from "../hooks/useAssistant";

import AssistantSidebar from "../components/ai-assistant/AssistantSidebar";
import AssistantChat from "../components/ai-assistant/AssistantChat";

export default function Assistant() {
  const {
    chats,
    currentChat,
    loadingChats,
    loadingChat,
    sending,
    error,
    errorDismissed,

    sidebarOpen,
    suggestedPrompt,

    dailyChatsCreated,
    dailyChatLimit,

    currentUserMessageCount,
    conversationLimitReached,

    messagesContainerRef,

    setSidebarOpen,
    setErrorDismissed,

    handleSelectChat,
    handleNewChat,
    handleSuggestion,
    handleSendMessage,
    deleteChat,
  } = useAssistant();

  return (
    <main className="h-[calc(100dvh-64px-64px)] overflow-hidden bg-[var(--color-bg)] lg:h-[calc(100dvh-67px)]">
      <div className="h-full w-full overflow-hidden">
        <div className="flex h-full min-h-0 overflow-hidden bg-[var(--color-surface)]">
          {/* Desktop assistant sidebar. */}
          <aside className="hidden w-72 shrink-0 overflow-hidden border-r border-[var(--color-border)] bg-[var(--color-surface-muted)] lg:flex lg:flex-col">
            <AssistantSidebar
              chats={chats}
              currentChat={currentChat}
              loading={loadingChats}
              dailyChatsCreated={dailyChatsCreated}
              dailyChatLimit={dailyChatLimit}
              onSelectChat={handleSelectChat}
              onNewChat={handleNewChat}
              onDeleteChat={deleteChat}
            />
          </aside>

          {/* Animated mobile assistant sidebar drawer. */}
          <AnimatePresence>
            {sidebarOpen && (
              <div className="fixed inset-0 z-50 lg:hidden">
                <Motion.button
                  type="button"
                  aria-label="Close chat sidebar"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="absolute inset-0 bg-[var(--color-overlay)] backdrop-blur-[2px]"
                  onClick={() => setSidebarOpen(false)}
                />

                <Motion.aside
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex h-full w-[85%] max-w-sm flex-col overflow-hidden border-r border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl"
                >
                  <AssistantSidebar
                    chats={chats}
                    currentChat={currentChat}
                    loading={loadingChats}
                    mobile
                    dailyChatsCreated={dailyChatsCreated}
                    dailyChatLimit={dailyChatLimit}
                    onSelectChat={handleSelectChat}
                    onNewChat={handleNewChat}
                    onDeleteChat={deleteChat}
                    onClose={() => setSidebarOpen(false)}
                  />
                </Motion.aside>
              </div>
            )}
          </AnimatePresence>

          {/* Main assistant conversation. */}
          <AssistantChat
            currentChat={currentChat}
            loadingChat={loadingChat}
            loadingChats={loadingChats}
            sending={sending}
            error={error}
            errorDismissed={errorDismissed}
            setErrorDismissed={setErrorDismissed}
            conversationLimitReached={conversationLimitReached}
            currentUserMessageCount={currentUserMessageCount}
            suggestedPrompt={suggestedPrompt}
            messagesContainerRef={messagesContainerRef}
            onOpenSidebar={() => setSidebarOpen(true)}
            onSuggestion={handleSuggestion}
            onSendMessage={handleSendMessage}
          />
        </div>
      </div>
    </main>
  );
}
