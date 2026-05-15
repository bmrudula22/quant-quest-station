import { createFileRoute, Link } from "@tanstack/react-router";
import { useProgress } from "@/store/progress";
import { topics, getTopic } from "@/data/topics";
import { Flame, BookOpen, Brain, Trophy, RotateCcw } from "lucide-react";

export const Route = createFileRoute("/progress")({
  head: () => ({
    meta: [
      { title: "Progress — Data Analyst Pocket Cheat Sheet" },
      { name: "description", content: "Track your learning streak, completed sections and quiz scores." },
      { property: "og:title", content: "Your Progress" },
      { property: "og:description", content: "Track your learning streak, completed sections and quiz scores." },
    ],
  }),
  component: ProgressPage,
});

function ProgressPage() {
  const read = useProgress((s) => s.read);
  const scores = useProgress((s) => s.scores);
  const streak = useProgress((s) => s.streak.count);
  const reset = useProgress((s) => s.reset);

  const readKeys = Object.keys(read);
  const totalRead = readKeys.length;

  const perTopic = topics
    .filter((t) => !t.comingSoon)
    .map((t) => {
      const total = t.tabs.reduce((n, tab) => n + tab.sections.length, 0);
      const done = readKeys.filter((k) => k.startsWith(t.id + ":")).length;
      return { topic: t, total, done, pct: total ? Math.round((done / total) * 100) : 0 };
    });

  const badges = [
    { id: "starter", label: "Getting started", earned: totalRead >= 1, desc: "Read your first section" },
    { id: "ten", label: "Ten under your belt", earned: totalRead >= 10, desc: "Read 10 sections" },
    { id: "twenty-five", label: "Quarter master", earned: totalRead >= 25, desc: "Read 25 sections" },
    { id: "streak3", label: "3-day streak", earned: streak >= 3, desc: "3 days in a row" },
    { id: "streak7", label: "Weekly warrior", earned: streak >= 7, desc: "7 days in a row" },
    { id: "quiz1", label: "Quiz curious", earned: scores.length >= 1, desc: "Complete your first quiz" },
    { id: "perfect", label: "Perfectionist", earned: scores.some((s) => s.score === s.total), desc: "Score 100% on a quiz" },
  ];

  return (
    <div className="px-4 lg:px-8 py-6 lg:py-8 max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold">Your progress</h1>
        <p className="text-sm text-muted-foreground mt-1">Everything is stored locally in your browser.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat icon={Flame} label="Streak" value={`${streak}d`} accent="text-difficulty-advanced" />
        <Stat icon={BookOpen} label="Sections read" value={String(totalRead)} accent="text-primary" />
        <Stat icon={Brain} label="Quizzes" value={String(scores.length)} accent="text-difficulty-intermediate" />
        <Stat icon={Trophy} label="Badges" value={`${badges.filter((b) => b.earned).length}/${badges.length}`} accent="text-difficulty-beginner" />
      </div>

      <section>
        <h2 className="text-lg font-semibold mb-3">Per-topic progress</h2>
        <div className="space-y-3">
          {perTopic.map(({ topic, done, total, pct }) => (
            <Link
              key={topic.id}
              to="/cheatsheets/$topicId"
              params={{ topicId: topic.id }}
              className="block rounded-xl border border-border bg-card p-4 shadow-card hover-lift"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">{topic.title}</span>
                <span className="text-xs text-muted-foreground">{done} / {total} · {pct}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                <div className="h-full bg-gradient-primary" style={{ width: `${pct}%` }} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-3">Badges</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`rounded-xl border p-4 ${b.earned ? "border-primary/30 bg-primary/5" : "border-border bg-card opacity-70"}`}
            >
              <div className="flex items-center gap-2">
                <Trophy className={`size-4 ${b.earned ? "text-primary" : "text-muted-foreground"}`} />
                <span className="font-medium text-sm">{b.label}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {scores.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold mb-3">Recent quiz scores</h2>
          <div className="space-y-2">
            {scores.slice(0, 10).map((s, i) => {
              const t = getTopic(s.topicId);
              const pct = Math.round((s.score / s.total) * 100);
              return (
                <div key={i} className="flex items-center gap-3 rounded-xl border border-border bg-card p-3">
                  <span className="font-medium flex-1">{t?.title ?? s.topicId}</span>
                  <span className="text-sm text-muted-foreground">{s.score}/{s.total}</span>
                  <span className="text-sm font-mono w-12 text-right">{pct}%</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <button
        onClick={() => {
          if (confirm("Reset all progress? This cannot be undone.")) reset();
        }}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-destructive transition-colors"
      >
        <RotateCcw className="size-4" /> Reset progress
      </button>
    </div>
  );
}

function Stat({ icon: Icon, label, value, accent }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; accent: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-card">
      <Icon className={`size-5 ${accent}`} />
      <div className="text-2xl font-semibold mt-2">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}
