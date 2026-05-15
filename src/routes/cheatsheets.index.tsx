import { createFileRoute } from "@tanstack/react-router";
import { topics } from "@/data/topics";
import { TopicCard } from "@/components/TopicCard";
import { useState } from "react";
import type { Difficulty } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/cheatsheets/")({
  head: () => ({
    meta: [
      { title: "Cheat Sheets — Data Analyst Pocket Cheat Sheet" },
      { name: "description", content: "Browse cheat sheets for SQL, Python, Pandas, Excel and more." },
      { property: "og:title", content: "Cheat Sheets" },
      { property: "og:description", content: "Browse cheat sheets for SQL, Python, Pandas, Excel and more." },
    ],
  }),
  component: CheatSheetsIndex,
});

const filters: ("all" | Difficulty)[] = ["all", "beginner", "intermediate", "advanced"];

function CheatSheetsIndex() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");

  const filtered = topics.filter((t) => {
    if (filter !== "all" && t.difficulty !== filter) return false;
    if (q && !`${t.title} ${t.description} ${t.short}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="px-4 lg:px-8 py-6 lg:py-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold">Cheat Sheets</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {topics.length} modules. Tap any card to dive in.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter modules…"
          className="flex-1 h-10 px-4 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <div className="flex gap-1 p-1 rounded-lg bg-secondary self-start">
          {filters.map((f) => (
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
