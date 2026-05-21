import * as Icons from "lucide-react";
import type { BadgeDef } from "@/data/badges";
import { cn } from "@/lib/utils";

export function BadgeCard({ badge, earned }: { badge: BadgeDef; earned: boolean }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[badge.icon] ?? Icons.Trophy;
  return (
    <div
      className={cn(
        "relative rounded-xl border p-4 transition-all overflow-hidden",
        earned
          ? "border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10 shadow-card"
          : "border-border bg-card opacity-60 grayscale",
      )}
    >
      {earned && (
        <div className="absolute -top-8 -right-8 size-20 rounded-full bg-primary/20 blur-2xl" />
      )}
      <div className="flex items-center gap-2.5 relative">
        <div
          className={cn(
            "size-9 rounded-lg flex items-center justify-center",
            earned ? "bg-gradient-primary text-primary-foreground shadow-sm" : "bg-muted text-muted-foreground",
          )}
        >
          <Icon className="size-4" />
        </div>
        <div className="min-w-0">
          <div className="font-medium text-sm truncate">{badge.label}</div>
          <p className="text-xs text-muted-foreground truncate">{badge.desc}</p>
        </div>
      </div>
    </div>
  );
}
