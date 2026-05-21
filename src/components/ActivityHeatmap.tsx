import { useProgress } from "@/store/progress";
import { useMemo } from "react";

function dateKey(d: Date) {
  return d.toISOString().slice(0, 10);
}

export function ActivityHeatmap() {
  const history = useProgress((s) => s.history);

  const days = useMemo(() => {
    const arr: { key: string; date: Date; xp: number }[] = [];
    const now = new Date();
    for (let i = 89; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = dateKey(d);
      arr.push({ key, date: d, xp: history[key]?.xp ?? 0 });
    }
    return arr;
  }, [history]);

  const max = Math.max(20, ...days.map((d) => d.xp));

  const intensity = (xp: number) => {
    if (xp === 0) return "bg-secondary";
    const ratio = xp / max;
    if (ratio < 0.25) return "bg-primary/25";
    if (ratio < 0.5) return "bg-primary/50";
    if (ratio < 0.75) return "bg-primary/75";
    return "bg-primary";
  };

  // group into weeks (columns)
  const weeks: typeof days[] = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));

  const totalXp = days.reduce((s, d) => s + d.xp, 0);
  const activeDays = days.filter((d) => d.xp > 0).length;

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="font-semibold text-sm">Activity — last 90 days</h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {activeDays} active days · {totalXp} XP earned
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-[10px] text-muted-foreground">
          <span>Less</span>
          <div className="size-2.5 rounded-sm bg-secondary" />
          <div className="size-2.5 rounded-sm bg-primary/25" />
          <div className="size-2.5 rounded-sm bg-primary/50" />
          <div className="size-2.5 rounded-sm bg-primary/75" />
          <div className="size-2.5 rounded-sm bg-primary" />
          <span>More</span>
        </div>
      </div>

      <div className="flex gap-[3px] overflow-x-auto pb-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((d) => (
              <div
                key={d.key}
                title={`${d.key}: ${d.xp} XP`}
                className={`size-3 rounded-sm ${intensity(d.xp)} transition-colors`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
