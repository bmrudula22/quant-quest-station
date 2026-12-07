import { createFileRoute } from "@tanstack/react-router";
import { MessageSquare, Trash2 } from "lucide-react";
import { FeedbackForm } from "@/components/FeedbackForm";
import { useFeedback, feedbackTypeLabels } from "@/store/feedback";

export const Route = createFileRoute("/feedback")({
  head: () => ({
    meta: [
      { title: "Feedback — Data Analyst Pocket Cheat Sheet" },
      {
        name: "description",
        content:
          "Share suggestions, report issues, give learning feedback, or request new topics.",
      },
      { property: "og:title", content: "Feedback — Data Analyst Pocket Cheat Sheet" },
      {
        property: "og:description",
        content: "Help shape the platform with your feedback.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: FeedbackPage,
});

function FeedbackPage() {
  const submissions = useFeedback((s) => s.submissions);
  const clear = useFeedback((s) => s.clear);

  return (
    <div className="px-4 lg:px-8 py-6 lg:py-8 max-w-2xl mx-auto space-y-6 animate-fade-in">
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-primary">
          <MessageSquare className="size-3.5" /> We're listening
        </div>
        <h1 className="text-2xl lg:text-3xl font-bold">Feedback</h1>
        <p className="text-sm text-muted-foreground">
          Share a suggestion, report an issue, give learning feedback, or request a new
          topic. Your input shapes what we build next.
        </p>
      </header>

      <FeedbackForm />

      {submissions.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">Your recent feedback</h2>
            <button
              onClick={() => {
                if (confirm("Clear your local feedback history?")) clear();
              }}
              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors"
            >
              <Trash2 className="size-3.5" /> Clear
            </button>
          </div>
          <ul className="space-y-2">
            {submissions.map((s) => (
              <li
                key={s.id}
                className="rounded-xl border border-border bg-card p-3 text-sm"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full bg-accent text-accent-foreground">
                    {feedbackTypeLabels[s.type]}
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {new Date(s.createdAt).toLocaleString()}
                  </span>
                </div>
                <p className="text-sm text-foreground/90 whitespace-pre-wrap leading-relaxed">
                  {s.message}
                </p>
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-muted-foreground">
            Feedback is sent to our team; this history is kept on your device.
          </p>
        </section>
      )}
    </div>
  );
}
