import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { search } from "@/lib/search";
import { BookOpen, Hash, MessagesSquare } from "lucide-react";

export function SearchPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const results = useMemo(() => search(q, 20), [q]);

  useEffect(() => {
    if (!open) setQ("");
  }, [open]);

  const go = (path: string) => {
    onOpenChange(false);
    navigate({ to: path });
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search topics, sections, interview questions…" value={q} onValueChange={setQ} />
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
                <CommandItem key={i} onSelect={() => go(path)} value={`${r.title} ${r.subtitle ?? ""}`}>
                  <Icon className="size-4 mr-2 text-muted-foreground shrink-0" />
                  <div className="flex flex-col min-w-0">
                    <span className="truncate">{r.title}</span>
                    {r.subtitle && (
                      <span className="text-xs text-muted-foreground truncate">{r.subtitle}</span>
                    )}
                  </div>
                </CommandItem>
              );
            })}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  );
}
