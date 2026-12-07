import { createFileRoute } from "@tanstack/react-router";
import { topics } from "@/data/topics";
import { TopicCard } from "@/components/TopicCard";
import { useMemo, useState } from "react";
import type { Difficulty } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useBookmarks } from "@/store/bookmarks";
import { useProgress } from "@/store/progress";
import { Bookmark as BookmarkIcon, Search, SlidersHorizontal } from "lucide-react";

export const Route = createFileRoute("/cheatsheets/")({
  head: () => ({
    meta: [
      { title: "Cheat Sheets — Data Analyst Pocket Cheat Sheet" },
      { name: "description", content: "Browse cheat sheets for SQL, Python, Pandas, Excel and more." },
      { property: "og:title", content: "Cheat Sheets — Data Analyst Pocket Cheat Sheet" },
      { property: "og:description", content: "Browse cheat sheets for SQL, Python, Pandas, Excel and more." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CheatSheetsIndex,
});

const difficulties: ("all" | Difficulty)[] = ["all", "beginner", "intermediate", "advanced"];
type Sort = "recommended" | "alpha" | "progress";

function CheatSheetsIndex() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<(typeof difficulties)[number]>("all");
  const [savedOnly, setSavedOnly] = useState(false);
  const [hideSoon, setHideSoon] = useState(false);
  const [sort, setSort] = useState<Sort>("recommended");

  const bookmarks = useBookmarks((s) => s.items);
  const read = useProgress((s) => s.read);

  const bookmarkedIds = useMemo(
    () => new Set(bookmarks.filter((b) => b.kind === "topic").map((b) => b.topicId)),
    [bookmarks],
  );

  const filtered = useMemo(() => {
    const arr = topics.filter((t) => {
      if (filter !== "all" && t.difficulty !== filter) return false;
      if (savedOnly && !bookmarkedIds.has(t.id)) return false;
      if (hideSoon && t.comingSoon) return false;
      if (q && !`${t.title} ${t.description} ${t.short}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    const withMeta = arr.map((t) => {
      const total = t.tabs.reduce((n, tab) => n + tab.sections.length, 0);
      const done = Object.keys(read).filter((k) => k.startsWith(t.id + ":")).length;
      return { topic: t, pct: total ? done / total : 0 };
    });
    if (sort === "alpha") withMeta.sort((a, b) => a.topic.title.localeCompare(b.topic.title));
    if (sort === "progress") withMeta.sort((a, b) => b.pct - a.pct);
    if (sort === "recommended") withMeta.sort((a, b) => Number(!!a.topic.comingSoon) - Number(!!b.topic.comingSoon));
    return withMeta.map((m) => m.topic);
  }, [q, filter, savedOnly, hideSoon, sort, bookmarkedIds, read]);

  return (
    <div className="px-4 lg:px-8 py-6 lg:py-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold">Cheat Sheets</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {topics.length} modules · showing {filtered.length}
        </p>
      </div>

      <div className="space-y-3 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter modules…"
            className="w-full h-10 pl-9 pr-4 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex gap-1 p-1 rounded-lg bg-secondary">
            {difficulties.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-3 h-8 rounded-md text-xs capitalize font-medium transition-colors",
                  filter === f ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {f}
              </button>
            ))}
          </div>

          <button
            onClick={() => setSavedOnly((v) => !v)}
            className={cn(
              "inline-flex items-center gap-1.5 px-3 h-9 rounded-lg border text-xs font-medium transition-colors",
              savedOnly
                ? "border-primary/40 bg-primary/10 text-primary"
                : "border-border bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            <BookmarkIcon className="size-3.5" /> Bookmarked
          </button>

          <button
            onClick={() => setHideSoon((v) => !v)}
            className={cn(
              "px-3 h-9 rounded-lg border text-xs font-medium transition-colors",
              hideSoon
                ? "border-primary/40 bg-primary/10 text-primary"
                : "border-border bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            Hide "coming soon"
          </button>

          <div className="ml-auto inline-flex items-center gap-1.5 text-xs">
            <SlidersHorizontal className="size-3.5 text-muted-foreground" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-9 px-2 rounded-lg border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="recommended">Recommended</option>
              <option value="alpha">A → Z</option>
              <option value="progress">Most progress</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((t) => (
          <TopicCard key={t.id} topic={t} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">No modules match your filters.</div>
      )}
    </div>
  );
}
