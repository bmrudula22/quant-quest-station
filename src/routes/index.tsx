import { createFileRoute, Link } from "@tanstack/react-router";
import { topics } from "@/data/topics";
import { TopicCard } from "@/components/TopicCard";
import { dailyTips, questionsOfTheDay, pickByDay } from "@/data/tips";
import { useProgress } from "@/store/progress";
import { useEffect, useState } from "react";
import { Sparkles, BookOpen, Brain, Bookmark, BarChart3, ArrowRight, Lightbulb, HelpCircle, MessageSquare } from "lucide-react";
import { useBookmarks } from "@/store/bookmarks";
import { getTopic } from "@/data/topics";
import { XPBar } from "@/components/XPBar";
import { MissionWidget } from "@/components/MissionWidget";
import { ActivityHeatmap } from "@/components/ActivityHeatmap";
import { XP_MARK_KNOWN } from "@/lib/xp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Home — Data Analyst Pocket Cheat Sheet" },
      { name: "description", content: "Your dashboard for SQL, Python, Pandas and Excel cheat sheets, quizzes and interview prep." },
      { property: "og:title", content: "Data Analyst Pocket Cheat Sheet" },
      { property: "og:description", content: "Cheat sheets, interview prep, quizzes for data analysts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Home,
});

function Home() {
  const tip = pickByDay(dailyTips);
  const qotd = pickByDay(questionsOfTheDay);
  const recent = useProgress((s) => s.recent);
  const scores = useProgress((s) => s.scores);
  const bookmarks = useBookmarks((s) => s.items);
  const readCount = useProgress((s) => Object.keys(s.read).length);
  const streak = useProgress((s) => s.streak.count);

  const [showAnswer, setShowAnswer] = useState(false);
  const [markedKnown, setMarkedKnown] = useState(false);

  useEffect(() => {
    useProgress.getState().pingStreak();
  }, []);

  const featured = topics.filter((t) => !t.comingSoon);

  return (
    <div className="px-4 lg:px-8 py-6 lg:py-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-primary text-primary-foreground p-6 lg:p-10 shadow-elegant">
        <div className="absolute -top-20 -right-20 size-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-16 -left-10 size-64 rounded-full bg-white/10 blur-3xl" />
        <div className="relative max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-medium">
            <Sparkles className="size-3.5" /> Pocket-sized data analyst playbook
          </div>
          <h1 className="mt-4 text-3xl lg:text-5xl font-bold leading-tight">
            Your placement prep partner for data analyst roles.
          </h1>
          <p className="mt-3 text-base lg:text-lg text-primary-foreground/85">
            Free, fast and focused. SQL, Python, Pandas, Excel —
            cheat sheets, quizzes and interview prep built to help
            you crack your campus placement.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/cheatsheets"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#4C1D95] font-bold border-2 border-[#4C1D95] shadow-md hover:shadow-lg transition-shadow"
            >
              Browse cheat sheets <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/quiz"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 backdrop-blur border border-white/30 font-medium hover:bg-white/25 transition-colors"
            >
              Take a quiz
            </Link>
            <Link
              to="/roadmap"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 backdrop-blur border border-white/30 font-medium hover:bg-white/25 transition-colors"
            >
              🗺️ Play the Quest Map
            </Link>
          </div>
        </div>
      </section>

      {/* XP + Mission */}
      <section className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <XPBar />
        </div>
        <MissionWidget />
      </section>

      {/* Quick stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <StatCard label="Daily streak" value={`${streak}d`} sub="🔥 keep it going" />
        <StatCard label="Sections read" value={String(readCount)} sub="across all topics" />
        <StatCard label="Quizzes taken" value={String(scores.length)} sub="practice makes perfect" />
        <StatCard label="Bookmarks" value={String(bookmarks.length)} sub="saved for later" />
      </section>

      {/* Activity heatmap */}
      <ActivityHeatmap />

      {/* Daily tip + QOTD */}
      <section className="grid lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            <Lightbulb className="size-4 text-warning" /> Daily tip
          </div>
          <p className="mt-2 text-base leading-relaxed">{tip}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              <HelpCircle className="size-4 text-primary" /> Question of the day
            </div>
            <span className={
              "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border " +
              (qotd.difficulty === "Beginner"
                ? "bg-success/30 text-success border-success/50"
                : qotd.difficulty === "Intermediate"
                ? "bg-warning/30 text-warning border-warning/50"
                : "bg-destructive/30 text-destructive border-destructive/50")
            }>
              {qotd.difficulty}
            </span>
          </div>
          <p className="mt-2 text-base font-medium">{qotd.q}</p>
          {showAnswer ? (
            <div className="mt-2 animate-fade-in">
              <p className="text-sm text-muted-foreground leading-relaxed">{qotd.a}</p>
              <button
                onClick={() => {
                  if (markedKnown) return;
                  useProgress.getState().awardXp(XP_MARK_KNOWN, "mark-known");
                  setMarkedKnown(true);
                }}
                disabled={markedKnown}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                {markedKnown ? "Marked ✓" : "Mark as known (+10 XP)"}
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowAnswer(true)}
              className="mt-3 text-sm text-primary hover:underline"
            >
              Show answer →
            </button>
          )}
        </div>
      </section>

      {/* Continue learning */}
      {recent.length > 0 && (
        <section>
          <SectionHeader title="Continue learning" link={{ to: "/cheatsheets", label: "View all" }} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {recent.slice(0, 3).map((r) => {
              const t = getTopic(r.topicId);
              return t ? <TopicCard key={r.topicId} topic={t} /> : null;
            })}
          </div>
        </section>
      )}

      {/* Topics */}
      <section>
        <SectionHeader title="Core modules" subtitle="Built deep — start here" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4">
          {featured.map((t) => (
            <TopicCard key={t.id} topic={t} />
          ))}
        </div>
      </section>



      {/* Quick access */}
      <section>
        <SectionHeader title="Quick access" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          <QuickLink to="/quiz" icon={Brain} label="Quiz mode" desc="Test yourself with MCQs" />
          <QuickLink to="/interview" icon={HelpCircle} label="Interview prep" desc="Common questions & answers" />
          <QuickLink to="/favorites" icon={Bookmark} label="Favorites" desc="Your bookmarked items" />
          <QuickLink to="/progress" icon={BarChart3} label="Progress" desc="XP, streak, badges" />
        </div>
      </section>

      {/* Feedback teaser */}
      <section>
        <Link
          to="/feedback"
          className="group block rounded-2xl border border-border bg-card p-5 lg:p-6 shadow-card hover-lift"
        >
          <div className="flex items-start gap-4">
            <div className="size-11 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center shadow-elegant shrink-0">
              <MessageSquare className="size-5" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-semibold">Help shape what we build next</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Share a suggestion, report a bug, give learning feedback, or request a new topic.
              </p>
            </div>
            <ArrowRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 self-center" />
          </div>
        </Link>
      </section>
    </div>
  );
}

function SectionHeader({ title, subtitle, link }: { title: string; subtitle?: string; link?: { to: string; label: string } }) {
  return (
    <div className="flex items-end justify-between">
      <div>
        <h2 className="text-lg lg:text-xl font-semibold">{title}</h2>
        {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
      {link && (
        <Link to={link.to} className="text-sm text-primary hover:underline inline-flex items-center gap-1">
          {link.label} <ArrowRight className="size-3.5" />
        </Link>
      )}
    </div>
  );
}

function StatCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-card hover-lift">
      <div className="text-xs text-muted-foreground uppercase tracking-wider">{label}</div>
      <div className="text-2xl font-bold mt-1 tabular-nums">{value}</div>
      <div className="text-[11px] text-muted-foreground mt-0.5">{sub}</div>
    </div>
  );
}

function QuickLink({ to, icon: Icon, label, desc }: { to: string; icon: React.ComponentType<{ className?: string }>; label: string; desc: string }) {
  return (
    <Link
      to={to}
      className="group rounded-2xl border border-border bg-card p-4 shadow-card hover-lift flex items-start gap-3"
    >
      <div className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
        <Icon className="size-5" />
      </div>
      <div className="min-w-0">
        <div className="font-medium text-sm">{label}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      <ArrowRight className="size-4 ml-auto text-muted-foreground transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
