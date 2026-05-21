import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { search } from "@/lib/search";
import { BookOpen, Hash, MessagesSquare } from "lucide-react";
import { cn } from "@/lib/utils";

type Filter = "all" | "topic" | "section" | "interview";

export function SearchPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const navigate = useNavigate();

  const results = useMemo(() => {
    const all = search(q, 30);
    return filter === "all" ? all : all.filter((r) => r.kind === filter);
  }, [q, filter]);

  useEffect(() => {
    if (!open) {
      setQ("");
      setFilter("all");
    }
  }, [open]);

  const go = (path: string) => {
    onOpenChange(false);
    navigate({ to: path });
  };

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "topic", label: "Topics" },
    { id: "section", label: "Sections" },
    { id: "interview", label: "Interview" },
  ];

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search topics, sections, interview questions…" value={q} onValueChange={setQ} />
      <div className="flex gap-1 px-3 pt-2 pb-1 border-b border-border">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              "text-xs px-2.5 py-1 rounded-md transition-colors",
              filter === f.id
                ? "bg-primary/10 text-primary font-medium"
                : "text-muted-foreground hover:text-foreground hover:bg-muted",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <CommandList>
        {q && <CommandEmpty>No results for "{q}"</CommandEmpty>}
        {!q && (
          <CommandGroup heading="Try">
            {["JOIN", "VLOOKUP", "groupby", "CTE", "pivot table"].map((s) => (
              <CommandItem key={s} onSelect={() => setQ(s)}>
                <Hash className="size-4 mr-2 text-muted-foreground" />
                {s}
              </CommandItem>
            ))}
          </CommandGroup>
        )}
        {results.length > 0 && (
          <CommandGroup heading="Results">
            {results.map((r, i) => {
              const Icon = r.kind === "topic" ? BookOpen : r.kind === "interview" ? MessagesSquare : Hash;
              const path =
                r.kind === "interview"
                  ? `/interview/${r.topicId}`
                  : `/cheatsheets/${r.topicId}`;
              return (
                <CommandItem key={i} onSelect={() => go(path)} value={`${r.title} ${r.subtitle ?? ""} ${i}`}>
                  <Icon className="size-4 mr-2 text-muted-foreground shrink-0" />
                  <div className="flex flex-col min-w-0">
                    <span className="truncate">{r.title}</span>
                    {r.subtitle && (
                      <span className="text-xs text-muted-foreground truncate">{r.subtitle}</span>
                    )}
                  </div>
                  <span className="ml-auto text-[10px] uppercase tracking-wider text-muted-foreground">
                    {r.kind}
                  </span>
                </CommandItem>
              );
            })}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  );
}
