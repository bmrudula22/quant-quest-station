import { useProgress } from "@/store/progress";
import { levelProgress } from "@/lib/xp";
import { Zap, Lock } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function XPBar({ compact = false, className }: { compact?: boolean; className?: string }) {
  const xp = useProgress((s) => s.xp);
  const signedIn = useProgress((s) => s.signedIn);
  const { level, intoLevel, spanLevel, pct, toNext } = levelProgress(xp);

  if (!signedIn) {
    return (
      <Link
        to="/auth"
        className={cn(
          "flex items-center gap-2 rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground transition-colors",
          compact ? "px-2.5 py-1.5 text-xs" : "p-5 text-sm shadow-card",
          className,
        )}
      >
        <Lock className="size-4 shrink-0" />
        <span>Sign in to earn XP &amp; streaks</span>
      </Link>
    );
  }

  if (compact) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <div className="size-7 rounded-lg bg-gradient-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground shadow-sm">
          {level}
        </div>
        <div className="flex-1 min-w-[80px]">
          <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
            <div
              className="h-full bg-gradient-primary transition-[width] duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
        <span className="text-xs font-mono text-muted-foreground tabular-nums">{xp}xp</span>
      </div>
    );
  }

  return (
    <div className={cn("rounded-2xl border border-border bg-card p-5 shadow-card overflow-hidden relative", className)}>
      <div className="absolute -top-16 -right-16 size-40 rounded-full bg-gradient-primary opacity-20 blur-3xl" />
      <div className="flex items-center gap-3 relative">
        <div className="size-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-elegant">
          <Zap className="size-6 text-primary-foreground" />
        </div>
        <div>
          <div className="text-xs text-muted-foreground uppercase tracking-wider">Level {level}</div>
          <div className="text-2xl font-bold tabular-nums">{xp.toLocaleString()} XP</div>
        </div>
      </div>
      <div className="mt-4 relative">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
          <span>{intoLevel} / {spanLevel} XP</span>
          <span>{toNext} XP to level {level + 1}</span>
        </div>
        <div className="h-2 rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full bg-gradient-primary transition-[width] duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
