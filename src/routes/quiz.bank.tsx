import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Check, Eye, Filter, Shuffle, Sparkles, Timer, Play, Pause, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import bank from "@/data/quizBank.json";

import { useProgress } from "@/store/progress";
import { XP_PER_QUIZ_CORRECT } from "@/lib/xp";

type Topic = "SQL" | "Python" | "Pandas" | "Excel" | "NumPy" | "Data Visualization";
type Difficulty = "Beginner" | "Intermediate" | "Advanced";

interface BankQ {
  id: number;
  topic: Topic;
  difficulty: Difficulty;
  question: string;
  options: Record<"A" | "B" | "C" | "D", string>;
  correct_answer: "A" | "B" | "C" | "D";
  explanation: string;
}

const QUESTIONS = (bank as { questions: BankQ[] }).questions;

const TOPICS: ("All" | Topic)[] = ["All", "SQL", "Python", "Pandas", "Excel", "NumPy", "Data Visualization"];
const DIFFS: ("All" | Difficulty)[] = ["All", "Beginner", "Intermediate", "Advanced"];

const diffStyles: Record<Difficulty, string> = {
  Beginner: "bg-emerald-500/20 text-emerald-300 border-emerald-500/50",
  Intermediate: "bg-amber-500/20 text-amber-300 border-amber-500/50",
  Advanced: "bg-rose-500/20 text-rose-300 border-rose-500/50",
};

const topicStyles: Record<Topic, string> = {
  SQL: "bg-sky-500/20 text-sky-300 border-sky-500/50",
  Python: "bg-yellow-500/20 text-yellow-300 border-yellow-500/50",
  Pandas: "bg-violet-500/20 text-violet-300 border-violet-500/50",
  Excel: "bg-green-500/20 text-green-300 border-green-500/50",
  NumPy: "bg-orange-500/20 text-orange-300 border-orange-500/50",
  "Data Visualization": "bg-pink-500/20 text-pink-300 border-pink-500/50",
};

export const Route = createFileRoute("/quiz/bank")({
  head: () => ({
    meta: [
      { title: "Interview Quiz Bank — Data Analyst Pocket Cheat Sheet" },
      { name: "description", content: "Interview prep MCQs across SQL, Python, Pandas, Excel, NumPy and Data Visualization with explanations." },
      { property: "og:title", content: "Interview Quiz Bank" },
      { property: "og:description", content: "MCQs across SQL, Python, Pandas, Excel, NumPy and Data Visualization." },
    ],
  }),
  component: BankPage,
});

function BankPage() {
  const [topic, setTopic] = useState<"All" | Topic>("All");
  const [difficulty, setDifficulty] = useState<"All" | Difficulty>("All");
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [secondsPerQ, setSecondsPerQ] = useState(0);

  const base = useMemo(
    () =>
      QUESTIONS.filter(
        (q) => (topic === "All" || q.topic === topic) && (difficulty === "All" || q.difficulty === difficulty),
      ),
    [topic, difficulty],
  );

  const filtered = useMemo(() => {
    if (shuffleSeed === 0) return base;
    const arr = [...base];
    let s = shuffleSeed;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      const j = Math.floor((s / 233280) * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [base, shuffleSeed]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: QUESTIONS.length };
    for (const q of QUESTIONS) c[q.topic] = (c[q.topic] ?? 0) + 1;
    return c;
  }, []);

  const timerOptions = [0, 15, 30, 60];

  return (
    <div className="px-4 lg:px-8 py-6 lg:py-8 max-w-3xl mx-auto">
      <Link to="/quiz" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="size-3.5" /> All quizzes
      </Link>

      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
          <Sparkles className="size-3.5" /> Interview bank
        </div>
        <h1 className="text-2xl lg:text-3xl font-bold mt-3">{QUESTIONS.length} interview prep MCQs</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Filter by topic and difficulty. Tap a question to reveal the answer and the explanation.
        </p>
      </div>

      <div className="space-y-3 mb-4">
        <FilterRow
          label="Topic"
          value={topic}
          options={TOPICS}
          onChange={(v) => setTopic(v as "All" | Topic)}
          counts={counts}
          styleMap={topicStyles}
        />
        <FilterRow
          label="Difficulty"
          value={difficulty}
          options={DIFFS}
          onChange={(v) => setDifficulty(v as "All" | Difficulty)}
          styleMap={diffStyles}
        />
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Timer per question</div>
          <div className="flex flex-wrap gap-2">
            {timerOptions.map((sec) => {
              const active = secondsPerQ === sec;
              return (
                <button
                  key={sec}
                  onClick={() => setSecondsPerQ(sec)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors inline-flex items-center gap-1.5",
                    active
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/40",
                  )}
                >
                  <Timer className="size-3.5" />
                  {sec === 0 ? "Off" : `${sec}s`}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Filter className="size-3.5" /> {filtered.length} question{filtered.length === 1 ? "" : "s"}
        </div>
        <button
          onClick={() => setShuffleSeed(Date.now() % 100000 || 1)}
          className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-primary/40 text-primary hover:bg-primary/10 transition-colors"
        >
          <Shuffle className="size-3.5" /> Shuffle
        </button>
        {shuffleSeed !== 0 && (
          <button
            onClick={() => setShuffleSeed(0)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-border text-muted-foreground hover:text-foreground transition-colors"
          >
            <RotateCcw className="size-3.5" /> Reset order
          </button>
        )}
      </div>

      <div className="space-y-3">
        {filtered.map((q) => (
          <QuestionCard key={`${shuffleSeed}-${q.id}`} q={q} timerSeconds={secondsPerQ} />
        ))}
        {filtered.length === 0 && (
          <div className="text-center text-sm text-muted-foreground py-10">No questions match these filters.</div>
        )}
      </div>
    </div>
  );
}


function FilterRow({
  label,
  value,
  options,
  onChange,
  counts,
  styleMap,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (v: string) => void;
  counts?: Record<string, number>;
  styleMap?: Record<string, string>;
}) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5">{label}</div>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const active = value === o;
          return (
            <button
              key={o}
              onClick={() => onChange(o)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors",
                active
                  ? styleMap?.[o] ?? "bg-primary text-primary-foreground border-primary"
                  : "border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/40",
              )}
            >
              {o}
              {counts?.[o] !== undefined && <span className="ml-1.5 opacity-70">{counts[o]}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function QuestionCard({ q, timerSeconds }: { q: BankQ; timerSeconds: number }) {
  const [revealed, setRevealed] = useState(false);
  const [picked, setPicked] = useState<"A" | "B" | "C" | "D" | null>(null);
  const [timeLeft, setTimeLeft] = useState(timerSeconds);
  const [running, setRunning] = useState(false);
  const awardXp = useProgress((s) => s.awardXp);

  useEffect(() => {
    setTimeLeft(timerSeconds);
    setRunning(false);
    setRevealed(false);
    setPicked(null);
  }, [timerSeconds, q.id]);

  useEffect(() => {
    if (!running || revealed || timerSeconds === 0) return;
    if (timeLeft <= 0) {
      setRevealed(true);
      setRunning(false);
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [running, timeLeft, revealed, timerSeconds]);

  const onPick = (key: "A" | "B" | "C" | "D") => {
    if (revealed) return;
    setPicked(key);
    setRevealed(true);
    setRunning(false);
    if (key === q.correct_answer) {
      awardXp(XP_PER_QUIZ_CORRECT, `bank-${q.id}`);
    }
  };

  const pct = timerSeconds > 0 ? Math.max(0, (timeLeft / timerSeconds) * 100) : 0;

  return (
    <div className="rounded-2xl border border-border bg-card shadow-card p-5 animate-fade-in">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className={cn("px-2 py-0.5 rounded-full text-[11px] font-bold border", topicStyles[q.topic])}>
          {q.topic}
        </span>
        <span className={cn("px-2 py-0.5 rounded-full text-[11px] font-bold border", diffStyles[q.difficulty])}>
          {q.difficulty}
        </span>
        <span className="text-xs text-muted-foreground ml-auto">#{q.id}</span>
      </div>

      {timerSeconds > 0 && (
        <div className="mb-3">
          <div className="flex items-center gap-2 mb-1.5">
            <Timer className={cn("size-3.5", timeLeft <= 5 && running ? "text-destructive" : "text-muted-foreground")} />
            <span className={cn("text-xs font-mono font-semibold", timeLeft <= 5 && running ? "text-destructive" : "text-muted-foreground")}>
              {timeLeft}s
            </span>
            {!revealed && (
              <button
                onClick={() => setRunning((r) => !r)}
                className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                {running ? <><Pause className="size-3" /> Pause</> : <><Play className="size-3" /> {timeLeft === timerSeconds ? "Start" : "Resume"}</>}
              </button>
            )}
          </div>
          <div className="h-1 rounded-full bg-secondary overflow-hidden">
            <div
              className={cn("h-full transition-[width] duration-1000 linear", timeLeft <= 5 ? "bg-destructive" : "bg-primary")}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}

      <h2 className="text-base font-semibold leading-snug">{q.question}</h2>

      <div className="space-y-2 mt-4">
        {(Object.keys(q.options) as ("A" | "B" | "C" | "D")[]).map((key) => {
          const isCorrect = key === q.correct_answer;
          const isPicked = picked === key;
          const showCorrect = revealed && isCorrect;
          const showWrong = revealed && isPicked && !isCorrect;
          return (
            <button
              key={key}
              onClick={() => onPick(key)}
              disabled={revealed}
              className={cn(
                "w-full text-left px-3 py-2.5 rounded-xl border text-sm transition-all flex items-center gap-3",
                !revealed && "border-border hover:border-primary hover:bg-primary/5",
                showCorrect && "border-success bg-success/10",
                showWrong && "border-destructive bg-destructive/10",
                revealed && !showCorrect && !isPicked && "border-border opacity-60",
              )}
            >
              <span
                className={cn(
                  "size-6 rounded-full border flex items-center justify-center text-xs font-mono shrink-0",
                  showCorrect
                    ? "bg-success border-success text-success-foreground"
                    : showWrong
                      ? "bg-destructive border-destructive text-destructive-foreground"
                      : "border-border",
                )}
              >
                {showCorrect ? <Check className="size-3.5" /> : key}
              </span>
              <span className="flex-1">{q.options[key]}</span>
            </button>
          );
        })}
      </div>

      {!revealed && (
        <button
          onClick={() => setRevealed(true)}
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <Eye className="size-4" /> Show answer
        </button>
      )}

      {revealed && (
        <div className="mt-4 p-4 rounded-xl bg-background border-2 border-primary/40 animate-fade-in">
          <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1 font-bold">
            Correct answer: <span className="text-success font-bold text-sm">{q.correct_answer}</span>
          </div>
          <div className="text-xs uppercase tracking-wider text-primary mt-3 mb-1.5 font-bold">Explanation</div>
          <p className="text-sm leading-relaxed text-foreground font-medium">{q.explanation}</p>
        </div>
      )}
    </div>
  );
}
