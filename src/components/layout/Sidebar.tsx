import { Link, useRouterState } from "@tanstack/react-router";
import { Home, BookOpen, Brain, Bookmark, BarChart3, MessagesSquare, Sparkles, ChevronRight, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { useProgress } from "@/store/progress";
import { getTopic, topics } from "@/data/topics";
import { XPBar } from "@/components/XPBar";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/cheatsheets", label: "Cheat Sheets", icon: BookOpen },
  { to: "/quiz", label: "Quiz", icon: Brain },
  { to: "/interview", label: "Interview", icon: MessagesSquare },
  { to: "/favorites", label: "Favorites", icon: Bookmark },
  { to: "/progress", label: "Progress", icon: BarChart3 },
  { to: "/feedback", label: "Feedback", icon: MessageSquare },
] as const;

export function Sidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const read = useProgress((s) => s.read);
  const recent = useProgress((s) => s.recent);

  const coreTopics = topics.filter((t) => !t.comingSoon).slice(0, 4);
  const continueTopic = recent[0] ? getTopic(recent[0].topicId) : null;

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-border bg-sidebar h-screen sticky top-0">
      <div className="px-6 py-5 flex items-center gap-2">
        <div className="size-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-elegant">
          <Sparkles className="size-5 text-primary-foreground" />
        </div>
        <div>
          <div className="text-sm font-semibold leading-tight">Pocket Cheat Sheet</div>
          <div className="text-xs text-muted-foreground">Data Analyst</div>
        </div>
      </div>

      <div className="px-4 pb-3">
        <XPBar compact />
      </div>

      <nav className="px-3 flex-1 overflow-y-auto">
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground px-3 mb-2">
          Learn
        </div>
        <ul className="space-y-1">
          {items.map((item) => {
            const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    "relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all",
                    active
                      ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/60",
                  )}
                >
                  {active && (
                    <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r bg-gradient-primary" />
                  )}
                  <item.icon className="size-4" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="text-[11px] uppercase tracking-wider text-muted-foreground px-3 mt-6 mb-2">
          Topics
        </div>
        <ul className="space-y-1">
          {coreTopics.map((t) => {
            const total = t.tabs.reduce((n, tab) => n + tab.sections.length, 0);
            const done = Object.keys(read).filter((k) => k.startsWith(t.id + ":")).length;
            const pct = total ? Math.round((done / total) * 100) : 0;
            return (
              <li key={t.id}>
                <Link
                  to="/cheatsheets/$topicId"
                  params={{ topicId: t.id }}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent/60 transition-colors group"
                >
                  <span
                    className={cn(
                      "size-2 rounded-full transition-colors",
                      pct === 100 ? "bg-success" : pct > 0 ? "bg-primary" : "bg-muted-foreground/30",
                    )}
                  />
                  <span className="flex-1 truncate">{t.title}</span>
                  <span className="text-[10px] text-muted-foreground tabular-nums">{pct}%</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {continueTopic && (
        <Link
          to="/cheatsheets/$topicId"
          params={{ topicId: continueTopic.id }}
          className="mx-3 mb-2 px-3 py-2.5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors flex items-center gap-2 group"
        >
          <div className="size-8 rounded-lg bg-gradient-primary flex items-center justify-center shrink-0">
            <BookOpen className="size-4 text-primary-foreground" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Continue</div>
            <div className="text-xs font-medium truncate">{continueTopic.title}</div>
          </div>
          <ChevronRight className="size-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
        </Link>
      )}

      <div className="p-3 mx-3 mb-3 rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant">
        <div className="text-[10px] uppercase tracking-wider opacity-90">Tip</div>
        <p className="text-xs mt-0.5 leading-snug">
          Press <kbd className="px-1 py-0.5 bg-white/20 rounded text-[10px] font-mono">⌘K</kbd> to search anything.
        </p>
      </div>
    </aside>
  );
}
