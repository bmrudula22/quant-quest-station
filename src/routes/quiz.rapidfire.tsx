import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, X, Zap, Timer, RotateCcw, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import bank from "@/data/quizBank.json";
import { useProgress } from "@/store/progress";
import { XP_PER_QUIZ_CORRECT } from "@/lib/xp";

type Topic = "SQL" | "Python" | "Pandas" | "Excel" | "NumPy" | "Data Visualization";
type Letter = "A" | "B" | "C" | "D";
interface BankQ {
  id: number;
  topic: Topic;
  difficulty: string;
  question: string;
  options: Record<Letter, string>;
  correct_answer: Letter;
  explanation: string;
}
interface Result {
  q: BankQ;
  picked: Letter | null; // null = timed out
  correct: boolean;
}

const QUESTIONS = (bank as { questions: BankQ[] }).questions;
const TOPICS: ("All" | Topic)[] = ["All", "SQL", "Python", "Pandas", "Excel", "NumPy", "Data Visualization"];
const LENGTHS = [
  { n: 5, label: "Short" },
  { n: 10, label: "Standard" },
  { n: 20, label: "Marathon" },
];
const TIMES = [
  { s: 45, label: "Sprint" },
  { s: 60, label: "Interview" },
];
const LETTERS: Letter[] = ["A", "B", "C", "D"];

export const Route = createFileRoute("/quiz/rapidfire")({
  head: () => ({
    meta: [
      { title: "Rapid-Fire Quiz — Data Analyst Pocket Cheat Sheet" },
      { name: "description", content: "Timed rapid-fire MCQ rounds for data analyst placement prep: 45s or 60s per question, no pause." },
      { property: "og:title", content: "Rapid-Fire Quiz" },
      { property: "og:description", content: "Timed rapid-fire rounds across SQL, Python, Pandas, Excel, NumPy and Data Viz." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RapidFirePage,
});

function shuffle<T>(arr: T[]) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function RapidFirePage() {
  const [phase, setPhase] = useState<"setup" | "play" | "done">("setup");
  const [length, setLength] = useState(10);
  const [seconds, setSeconds] = useState(45);
  const [topic, setTopic] = useState<"All" | Topic>("All");
  const [round, setRound] = useState<BankQ[]>([]);
  const [idx, setIdx] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const [left, setLeft] = useState(45);
  const [answered, setAnswered] = useState<Result | null>(null);
  const [xp, setXp] = useState(0);
  const awardXp = useProgress((s) => s.awardXp);
  const lockRef = useRef(false);

  const pool = QUESTIONS.filter((q) => topic === "All" || q.topic === topic);

  const start = () => {
    setRound(shuffle(pool).slice(0, length));
    setIdx(0);
    setResults([]);
    setXp(0);
    setAnswered(null);
    lockRef.current = false;
    setLeft(seconds);
    setPhase("play");
  };

  const submit = (picked: Letter | null) => {
    if (lockRef.current) return;
    lockRef.current = true;
    const q = round[idx];
    const r: Result = { q, picked, correct: picked === q.correct_answer };
    setAnswered(r);
    setResults((prev) => [...prev, r]);
    if (r.correct) {
      awardXp(XP_PER_QUIZ_CORRECT, "quiz");
      setXp((x) => x + XP_PER_QUIZ_CORRECT);
    }
  };

  // Continuous countdown — no pause control
  useEffect(() => {
    if (phase !== "play" || answered) return;
    if (left <= 0) {
      submit(null);
      return;
    }
    const t = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, answered, left]);

  const next = () => {
    if (idx + 1 >= round.length) {
      setPhase("done");
      return;
    }
    setIdx((i) => i + 1);
    setAnswered(null);
    lockRef.current = false;
    setLeft(seconds);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10">
      <Link to="/quiz" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="size-4" /> Back to quizzes
      </Link>

      {phase === "setup" && (
        <div className="rounded-2xl border bg-card p-5 sm:p-7 shadow-card space-y-6">
          <div className="flex items-center gap-3">
            <div className="size-11 rounded-xl flex items-center justify-center bg-primary text-primary-foreground">
              <Zap className="size-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Rapid-Fire Mode</h1>
              <p className="text-sm text-muted-foreground">The clock never stops. Answers stay hidden until you pick.</p>
            </div>
          </div>

          <Option label="Round length">
            {LENGTHS.map((l) => (
              <Chip key={l.n} active={length === l.n} onClick={() => setLength(l.n)}>
                {l.label} ({l.n})
              </Chip>
            ))}
          </Option>
          <Option label="Time per question">
            {TIMES.map((t) => (
              <Chip key={t.s} active={seconds === t.s} onClick={() => setSeconds(t.s)}>
                {t.s}s · {t.label}
              </Chip>
            ))}
          </Option>
          <Option label="Topic">
            {TOPICS.map((t) => (
              <Chip key={t} active={topic === t} onClick={() => setTopic(t)}>
                {t}
              </Chip>
            ))}
          </Option>

          {pool.length < length && (
            <p className="text-xs text-muted-foreground">Only {pool.length} questions available for this topic — the round will use all of them.</p>
          )}
          <button
            onClick={start}
            className="w-full rounded-xl bg-primary text-primary-foreground font-semibold py-3 hover:opacity-90 transition"
          >
            Start Rapid-Fire
          </button>
        </div>
      )}

      {phase === "play" && round[idx] && (
        <PlayCard
          q={round[idx]}
          idx={idx}
          total={round.length}
          left={left}
          seconds={seconds}
          answered={answered}
          onPick={submit}
          onNext={next}
        />
      )}

      {phase === "done" && (
        <Scorecard results={results} xp={xp} onAgain={() => setPhase("setup")} />
      )}
    </div>
  );
}

function Option({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">{label}</div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-3 py-1.5 rounded-lg border text-sm font-medium transition",
        active ? "bg-primary text-primary-foreground border-primary" : "bg-background hover:bg-muted",
      )}
    >
      {children}
    </button>
  );
}

function PlayCard({
  q, idx, total, left, seconds, answered, onPick, onNext,
}: {
  q: BankQ; idx: number; total: number; left: number; seconds: number;
  answered: Result | null; onPick: (l: Letter) => void; onNext: () => void;
}) {
  const pct = (left / seconds) * 100;
  const urgent = left <= 10 && !answered;
  return (
    <div className="rounded-2xl border bg-card p-5 sm:p-7 shadow-card space-y-5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold">Question {idx + 1} of {total}</span>
        <span className={cn("inline-flex items-center gap-1 font-mono font-semibold", urgent ? "text-destructive" : "text-muted-foreground")}>
          <Timer className="size-4" /> {left}s
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
        <div
          className={cn("h-full transition-all duration-1000 ease-linear", urgent ? "bg-destructive" : "bg-primary")}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="text-xs text-muted-foreground">{q.topic} · {q.difficulty}</div>
      <h2 className="text-lg font-semibold leading-snug">{q.question}</h2>

      <div className="space-y-2">
        {LETTERS.map((l) => {
          const isCorrect = answered && l === q.correct_answer;
          const isWrongPick = answered && answered.picked === l && !answered.correct;
          return (
            <button
              key={l}
              disabled={!!answered}
              onClick={() => onPick(l)}
              className={cn(
                "w-full text-left flex gap-3 items-start rounded-xl border px-4 py-3 text-sm transition",
                !answered && "hover:border-primary hover:bg-primary/5",
                isCorrect && "border-emerald-500 bg-emerald-500/15",
                isWrongPick && "border-destructive bg-destructive/10",
              )}
            >
              <span className="font-bold">{l}.</span>
              <span className="flex-1">{q.options[l]}</span>
              {isCorrect && <Check className="size-4 text-emerald-500 shrink-0" />}
              {isWrongPick && <X className="size-4 text-destructive shrink-0" />}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="space-y-4">
          <div className={cn("font-semibold text-sm", answered.correct ? "text-emerald-500" : "text-destructive")}>
            {answered.correct ? `Correct! +${XP_PER_QUIZ_CORRECT} XP` : answered.picked ? "Wrong answer" : "Time's up!"}
          </div>
          <div className="rounded-xl border bg-muted/50 p-4 text-sm text-foreground">
            <span className="font-semibold">Why: </span>{q.explanation}
          </div>
          <button onClick={onNext} className="w-full rounded-xl bg-primary text-primary-foreground font-semibold py-3 hover:opacity-90 transition">
            {idx + 1 >= total ? "See results" : "Next Question"}
          </button>
        </div>
      )}
    </div>
  );
}

function Scorecard({ results, xp, onAgain }: { results: Result[]; xp: number; onAgain: () => void }) {
  const correct = results.filter((r) => r.correct).length;
  const pct = results.length ? Math.round((correct / results.length) * 100) : 0;
  const missed = results.filter((r) => !r.correct);
  return (
    <div className="rounded-2xl border bg-card p-5 sm:p-7 shadow-card space-y-6">
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-bold">Round complete</h1>
        <div className="text-4xl font-bold text-primary">{correct} / {results.length}</div>
        <div className="text-sm text-muted-foreground">{pct}% accuracy · +{xp} XP earned</div>
      </div>

      {missed.length > 0 && (
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Review mistakes ({missed.length})</div>
          <div className="space-y-2">
            {missed.map((r) => (
              <details key={r.q.id} className="group rounded-xl border p-3 text-sm">
                <summary className="flex items-start gap-2 cursor-pointer list-none">
                  <ChevronDown className="size-4 mt-0.5 shrink-0 transition group-open:rotate-180" />
                  <span className="flex-1 font-medium">{r.q.question}</span>
                </summary>
                <div className="mt-3 space-y-2 pl-6">
                  <div className="text-destructive">Your answer: {r.picked ? `${r.picked}. ${r.q.options[r.picked]}` : "Timed out"}</div>
                  <div className="text-emerald-500">Correct: {r.q.correct_answer}. {r.q.options[r.q.correct_answer]}</div>
                  <div className="text-foreground">{r.q.explanation}</div>
                </div>
              </details>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <button onClick={onAgain} className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground font-semibold py-3 hover:opacity-90">
          <RotateCcw className="size-4" /> Play again
        </button>
        <Link to="/quiz" className="flex-1 text-center rounded-xl border font-semibold py-3 hover:bg-muted">
          Back to quizzes
        </Link>
      </div>
    </div>
  );
}
