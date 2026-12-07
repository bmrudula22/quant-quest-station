import { createFileRoute, Link } from "@tanstack/react-router";
import { useProgress } from "@/store/progress";
import { topics, getTopic } from "@/data/topics";
import { Flame, BookOpen, Brain, Trophy } from "lucide-react";
import { ResetAppDialog } from "@/components/ResetAppDialog";
import { XPBar } from "@/components/XPBar";
import { ActivityHeatmap } from "@/components/ActivityHeatmap";
import { SkillRadar } from "@/components/SkillRadar";
import { BadgeCard } from "@/components/BadgeCard";
import { badges } from "@/data/badges";

export const Route = createFileRoute("/progress")({
  head: () => ({
    meta: [
      { title: "Progress — Data Analyst Pocket Cheat Sheet" },
      { name: "description", content: "Track your XP, learning streak, completed sections and quiz scores." },
      { property: "og:title", content: "Your Progress" },
      { property: "og:description", content: "Track your XP, learning streak, completed sections and quiz scores." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ProgressPage,
});

function ProgressPage() {
  const state = useProgress();
  const { read, scores, streak } = state;
  const readKeys = Object.keys(read);
  const totalRead = readKeys.length;

  const perTopic = topics
    .filter((t) => !t.comingSoon)
    .map((t) => {
      const total = t.tabs.reduce((n, tab) => n + tab.sections.length, 0);
      const done = readKeys.filter((k) => k.startsWith(t.id + ":")).length;
      return { topic: t, total, done, pct: total ? Math.round((done / total) * 100) : 0 };
    });

  const earnedCount = badges.filter((b) => b.check(state)).length;

  return (
    <div className="px-4 lg:px-8 py-6 lg:py-8 max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold">Your progress</h1>
        <p className="text-sm text-muted-foreground mt-1">Your learning counts from the first step, with or without an account.</p>
      </div>

      <XPBar />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat icon={Flame} label="Streak" value={`${streak.count}d`} accent="text-difficulty-advanced" />
        <Stat icon={BookOpen} label="Sections read" value={String(totalRead)} accent="text-primary" />
        <Stat icon={Brain} label="Quizzes" value={String(scores.length)} accent="text-difficulty-intermediate" />
        <Stat icon={Trophy} label="Badges" value={`${earnedCount}/${badges.length}`} accent="text-difficulty-beginner" />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <ActivityHeatmap />
        <SkillRadar />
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
                <div className="h-full bg-gradient-primary transition-[width] duration-500" style={{ width: `${pct}%` }} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-3">Badges</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {badges.map((b) => (
            <BadgeCard key={b.id} badge={b} earned={b.check(state)} />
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

      <section className="rounded-2xl border border-destructive/30 bg-destructive/5 p-5">
        <h2 className="text-lg font-semibold">Danger zone</h2>
        <p className="text-sm text-muted-foreground mt-1 mb-4">Delete all progress, Quest Map stars, favorites and feedback saved in this browser.</p>
        <ResetAppDialog />
      </section>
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
