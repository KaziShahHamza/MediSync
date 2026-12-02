// client/src/components/ai-assistant/ChatEmptyState.jsx

// Displays the welcome state for an empty assistant conversation.
// Uses semantic Light/Dark tokens, gradient icon badge, and interactive prompt cards.

import { Activity, HeartPulse, MessageCircle, ShieldCheck } from "lucide-react";

import { InteractiveCard } from "../motion/MotionPrimitives";

const suggestions = [
  {
    icon: HeartPulse,
    title: "Understand symptoms",
    text: "Tell me about a symptom you're experiencing.",
  },
  {
    icon: Activity,
    title: "Health information",
    text: "Ask about your stored health measurements.",
  },
  {
    icon: ShieldCheck,
    title: "Know when to seek care",
    text: "Ask whether a symptom may need medical attention.",
  },
];

export default function ChatEmptyState({ onSuggestion }) {
  return (
    <div className="flex min-h-full items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-3xl text-center">
        {/* Render the assistant introduction icon with brand gradient. */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white shadow-sm">
          <MessageCircle size={26} />
        </div>

        <h2 className="mt-5 text-xl font-bold text-[var(--color-heading)] sm:text-2xl">
          How can I help you today?
        </h2>

        <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-[var(--color-muted)]">
          Talk with the MediSync Health Assistant about symptoms, your stored
          health records, and when it may be appropriate to seek medical care.
        </p>

        {/* Render predefined prompts for common assistant use cases. */}
        <div className="mt-8 grid gap-3 text-left sm:grid-cols-3">
          {suggestions.map((suggestion) => {
            const Icon = suggestion.icon;

            return (
              <button
                key={suggestion.title}
                type="button"
                onClick={() => onSuggestion?.(suggestion.text)}
                className="block h-full text-left"
              >
                <InteractiveCard className="h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-2xs transition hover:border-[var(--color-border-accent)] hover:bg-[var(--color-panel)]">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                    <Icon size={18} />
                  </div>

                  <h3 className="mt-3 text-sm font-semibold text-[var(--color-heading)]">
                    {suggestion.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-[var(--color-muted)]">
                    {suggestion.text}
                  </p>
                </InteractiveCard>
              </button>
            );
          })}
        </div>

        {/* Clarify that assistant responses are general information. */}
        <p className="mx-auto mt-7 max-w-md text-xs leading-5 text-[var(--color-muted)]">
          This assistant provides general health information and does not
          replace professional medical advice.
        </p>
      </div>
    </div>
  );
}
