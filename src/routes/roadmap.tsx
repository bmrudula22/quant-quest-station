import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Lock, Star, Crown, Play, Check, X, Trophy } from "lucide-react";
import { worlds, allLevels, starsFor, type RoadmapLevel } from "@/data/roadmap";
import { useRoadmap } from "@/store/roadmap";
import { useProgress } from "@/store/progress";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/roadmap")({
  head: () => ({
    meta: [
      { title: "Quest Map — Data Analyst Pocket Cheat Sheet" },
      { name: "description", content: "Play your way from Excel to placement-ready with a level-by-level data analyst quest map." },
      { property: "og:title", content: "Data Analyst Quest Map" },
      { property: "og:description", content: "Unlock levels, earn stars and beat boss quizzes across Excel, SQL, Python, Pandas, NumPy and Viz." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RoadmapPage,
});

const OFFSETS = ["translate-x-0", "translate-x-16", "translate-x-24", "translate-x-16", "translate-x-0", "-translate-x-16", "-translate-x-24", "-translate-x-16"];

function RoadmapPage() {
  const stars = useRoadmap((s) => s.stars);
  const [hydrated, setHydrated] = useState(false);
  const [active, setActive] = useState<RoadmapLevel | null>(null);
  useEffect(() => setHydrated(true), []);
  const st = hydrated ? stars : {};

  const firstOpen = allLevels.findIndex((l) => !st[l.id]);
  const totalStars = Object.values(st).reduce((a, b) => a + b, 0);
  let idx = -1;

  return (
    <div className="px-4 lg:px-8 py-6 max-w-3xl mx-auto animate-fade-in">
      <header className="rounded-3xl bg-gradient-primary text-primary-foreground p-6 shadow-elegant flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold">Quest Map</h1>
          <p className="text-sm text-primary-foreground/85 mt-1">Clear each level with 1+ correct answers to unlock the next. Aim for ⭐⭐⭐!</p>
        </div>
        <div className="text-center shrink-0">
          <div className="text-3xl font-bold flex items-center gap-1"><Star className="size-6 fill-current" />{totalStars}</div>
          <div className="text-xs opacity-80">of {allLevels.length * 3}</div>
        </div>
      </header>

      {worlds.map((w) => (
        <section key={w.id} className="mt-10">
          <div className="sticky top-16 z-10 rounded-2xl border border-border bg-card/95 backdrop-blur px-4 py-3 shadow-card flex items-center gap-3">
            <span className="text-2xl">{w.emoji}</span>
            <div>
              <div className="font-bold">{w.name}</div>
              <div className="text-xs text-muted-foreground">{w.topic} · {w.levels.length} levels</div>
            </div>
          </div>
          <div className="flex flex-col items-center gap-8 py-8">
            {w.levels.map((lvl) => {
              idx++;
              const i = idx;
              const earned = st[lvl.id] ?? 0;
              const locked = firstOpen !== -1 && i > firstOpen;
              const current = i === firstOpen;
              return (
                <div key={lvl.id} className={cn("flex flex-col items-center transition-transform", OFFSETS[i % OFFSETS.length])}>
                  {current && <span className="mb-2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold animate-bounce">PLAY</span>}
                  <button
                    disabled={locked}
                    onClick={() => setActive(lvl)}
                    aria-label={`${lvl.title}${locked ? " (locked)" : ""}`}
                    className={cn(
                      "rounded-full flex items-center justify-center border-b-[6px] transition-all active:translate-y-1 active:border-b-2",
                      lvl.boss ? "size-24" : "size-20",
                      locked && "bg-muted text-muted-foreground border-border cursor-not-allowed",
                      !locked && earned > 0 && "bg-warning text-warning-foreground border-warning/60",
                      current && "bg-gradient-primary text-primary-foreground border-primary/60 ring-4 ring-primary/30 animate-pulse",
                    )}
                  >
                    {locked ? <Lock className="size-7" /> : lvl.boss ? <Crown className="size-9" /> : earned > 0 ? <Check className="size-8" /> : <Play className="size-8" />}
                  </button>
                  <div className="mt-2 flex gap-0.5">
                    {[1, 2, 3].map((n) => (
                      <Star key={n} className={cn("size-4", n <= earned ? "fill-warning text-warning" : "text-muted-foreground/40")} />
                    ))}
                  </div>
                  <div className="text-xs font-medium mt-1 text-center max-w-[9rem]">{lvl.title}</div>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      {firstOpen === -1 && hydrated && (
        <div className="text-center rounded-3xl border border-border bg-card p-8 shadow-card">
          <Trophy className="size-12 mx-auto text-warning" />
          <h2 className="text-xl font-bold mt-2">You're placement ready! 🎉</h2>
          <p className="text-sm text-muted-foreground">Replay any level to collect missing stars.</p>
        </div>
      )}

      <LevelDialog level={active} onClose={() => setActive(null)} />
    </div>
  );
}

function LevelDialog({ level, onClose }: { level: RoadmapLevel | null; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);
  const setStars = useRoadmap((s) => s.setStars);

  useEffect(() => { setStep(0); setPicked(null); setCorrect(0); setDone(false); }, [level?.id]);
  if (!level) return null;
  const q = level.questions[step];

  const choose = (k: string) => {
    if (picked) return;
    setPicked(k);
    if (k === q.correct_answer) setCorrect((c) => c + 1);
  };
  const next = () => {
    if (step + 1 < level.questions.length) { setStep(step + 1); setPicked(null); return; }
    const s = starsFor(correct);
    if (s > 0) {
      setStars(level.id, s);
      useProgress.getState().awardXp(s * 15, "quiz");
    }
    setDone(true);
  };
  const s = starsFor(correct);

  return (
    <Dialog open={!!level} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">{level.boss && <Crown className="size-5 text-warning" />}{level.title}</DialogTitle>
        </DialogHeader>
        {done ? (
          <div className="text-center py-4 space-y-3">
            <div className="flex justify-center gap-1">
              {[1, 2, 3].map((n) => <Star key={n} className={cn("size-10", n <= s ? "fill-warning text-warning" : "text-muted-foreground/30")} />)}
            </div>
            <p className="text-lg font-bold">{s === 3 ? "Flawless!" : s > 0 ? "Level cleared!" : "Not quite — try again"}</p>
            <p className="text-sm text-muted-foreground">{correct}/{level.questions.length} correct{s > 0 ? ` · +${s * 15} XP` : ""}</p>
            <div className="flex justify-center gap-2">
              <Button variant="outline" onClick={() => { setStep(0); setPicked(null); setCorrect(0); setDone(false); }}>Replay</Button>
              <Button onClick={onClose}>Back to map</Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex gap-1">
              {level.questions.map((_, i) => <div key={i} className={cn("h-2 flex-1 rounded-full", i <= step ? "bg-primary" : "bg-muted")} />)}
            </div>
            <p className="font-medium">{q.question}</p>
            <div className="space-y-2">
              {Object.entries(q.options).map(([k, v]) => {
                const isRight = picked && k === q.correct_answer;
                const isWrong = picked === k && k !== q.correct_answer;
                return (
                  <button key={k} onClick={() => choose(k)} disabled={!!picked}
                    className={cn("w-full text-left px-4 py-3 rounded-xl border-2 text-sm flex items-center gap-2 transition-colors",
                      !picked && "border-border hover:border-primary hover:bg-accent",
                      isRight && "border-success bg-success/15",
                      isWrong && "border-destructive bg-destructive/15",
                      picked && !isRight && !isWrong && "border-border opacity-60")}>
                    <span className="font-bold">{k}.</span><span className="flex-1">{v}</span>
                    {isRight && <Check className="size-4 text-success" />}{isWrong && <X className="size-4 text-destructive" />}
                  </button>
                );
              })}
            </div>
            {picked && (
              <>
                <p className="text-sm rounded-xl bg-muted p-3">{q.explanation}</p>
                <Button className="w-full" onClick={next}>{step + 1 < level.questions.length ? "Next" : "Finish level"}</Button>
              </>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
