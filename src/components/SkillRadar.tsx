import { useProgress } from "@/store/progress";
import { topics } from "@/data/topics";
import { useMemo } from "react";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts";

export function SkillRadar() {
  const read = useProgress((s) => s.read);
  const data = useMemo(() => {
    return topics
      .filter((t) => !t.comingSoon)
      .map((t) => {
        const total = t.tabs.reduce((n, tab) => n + tab.sections.length, 0);
        const done = Object.keys(read).filter((k) => k.startsWith(t.id + ":")).length;
        return { topic: t.title, value: total ? Math.round((done / total) * 100) : 0 };
      });
  }, [read]);

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
      <h3 className="font-semibold text-sm">Skill radar</h3>
      <p className="text-xs text-muted-foreground mt-0.5">Completion % across core modules</p>
      <div className="h-64 mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data}>
            <PolarGrid stroke="hsl(var(--border))" />
            <PolarAngleAxis dataKey="topic" tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} />
            <Radar
              dataKey="value"
              stroke="var(--color-primary)"
              fill="var(--color-primary)"
              fillOpacity={0.35}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
