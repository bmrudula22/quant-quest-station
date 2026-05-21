import { Link } from "@tanstack/react-router";
import * as Icons from "lucide-react";
import type { Topic } from "@/lib/types";
import { DifficultyBadge } from "./DifficultyBadge";
import { BookmarkButton } from "./BookmarkButton";
import { useProgress } from "@/store/progress";
import { Clock, ArrowRight, Bell, BellRing } from "lucide-react";
import { cn } from "@/lib/utils";

export function TopicCard({ topic }: { topic: Topic }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[topic.icon] ?? Icons.BookOpen;
  const total = topic.tabs.reduce((n, t) => n + t.sections.length, 0);
  const read = useProgress((s) =>
    Object.keys(s.read).filter((k) => k.startsWith(topic.id + ":")).length,
  );
  const notifyOn = useProgress((s) => s.notifyTopics.includes(topic.id));
  const toggleNotify = useProgress((s) => s.toggleNotify);
  const pct = total ? Math.round((read / total) * 100) : 0;

  const handleNotify = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleNotify(topic.id);
  };

  const CardInner = (
    <>
      <div className={cn("absolute -top-12 -right-12 size-32 rounded-full bg-gradient-to-br opacity-15 blur-2xl", topic.color)} />

      <div className="flex items-start justify-between gap-3 relative">
        <div className={cn("size-11 rounded-xl flex items-center justify-center bg-gradient-to-br text-white shadow-md", topic.color)}>
          <Icon className="size-5" />
        </div>
        {topic.comingSoon ? (
          <button
            onClick={handleNotify}
            aria-label={notifyOn ? "Notification on" : "Notify me"}
            className={cn(
              "size-8 rounded-lg flex items-center justify-center transition-colors",
              notifyOn
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {notifyOn ? <BellRing className="size-4" /> : <Bell className="size-4" />}
          </button>
        ) : (
          <BookmarkButton
            kind="topic"
            topicId={topic.id}
            title={topic.title}
            subtitle={topic.short}
            size="sm"
          />
        )}
      </div>

      <div className="mt-4 relative">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold">{topic.title}</h3>
          {topic.comingSoon && (
            <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
              Soon
            </span>
          )}
        </div>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{topic.description}</p>
      </div>

      <div className="flex items-center gap-2 mt-4 relative">
        <DifficultyBadge level={topic.difficulty} />
        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
          <Clock className="size-3" /> {topic.estMinutes}m
        </span>
        {!topic.comingSoon && (
          <ArrowRight className="size-4 ml-auto text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
        )}
        {topic.comingSoon && notifyOn && (
          <span className="ml-auto text-[10px] text-primary font-medium">Notifying ✓</span>
        )}
      </div>

      {!topic.comingSoon && (
        <div className="mt-3 relative">
          <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1">
            <span>Progress</span>
            <span>{pct}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
            <div className="h-full bg-gradient-primary transition-[width] duration-500" style={{ width: `${pct}%` }} />
          </div>
        </div>
      )}
    </>
  );

  if (topic.comingSoon) {
    return (
      <div className="group relative block rounded-2xl border border-border bg-card p-5 shadow-card overflow-hidden">
        {CardInner}
      </div>
    );
  }

  return (
    <Link
      to="/cheatsheets/$topicId"
      params={{ topicId: topic.id }}
      className="group relative block rounded-2xl border border-border bg-card p-5 shadow-card hover-lift overflow-hidden"
    >
      {CardInner}
    </Link>
  );
}
