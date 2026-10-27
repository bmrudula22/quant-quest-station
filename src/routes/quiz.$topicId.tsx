import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { quizzes } from "@/data/quizzes";
import { getTopic } from "@/data/topics";
import { useState } from "react";
import { Check, X, ArrowLeft, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { useProgress } from "@/store/progress";
import { XP_PER_QUIZ_CORRECT, XP_PER_QUIZ_RETRY_CORRECT } from "@/lib/xp";

export const Route = createFileRoute("/quiz/$topicId")({
  loader: ({ params }) => {
    const topic = getTopic(params.topicId);
    const questions = quizzes[params.topicId];
    if (!topic || !questions) throw notFound();
    return { topicId: params.topicId, topicTitle: topic.title };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.topicTitle} Quiz — Data Analyst Pocket Cheat Sheet` },
      { name: "description", content: `Quiz yourself on ${loaderData?.topicTitle} fundamentals.` },
      { property: "og:title", content: `${loaderData?.topicTitle} Quiz` },
      { property: "og:description", content: `Quiz yourself on ${loaderData?.topicTitle} fundamentals.` },
    ],
  }),
  notFoundComponent: () => <div className="p-8 text-center text-muted-foreground">Quiz not found.</div>,
  errorComponent: ({ error }) => <div className="p-8 text-center text-destructive">{(error as Error).message}</div>,
  component: QuizSession,
});

function QuizSession() {
  const { topicId, topicTitle } = Route.useLoaderData() as { topicId: string; topicTitle: string };
  const questions = quizzes[topicId];

  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [locked, setLocked] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const saveQuiz = useProgress((s) => s.saveQuiz);
  const awardXp = useProgress((s) => s.awardXp);

  const q = questions[idx];

  const choose = (i: number) => {
    if (locked) return;
    setSelected(i);
    if (i === q.correct) {
      setLocked(true);
      if (attempts === 0) {
        setScore((s) => s + 1);
        awardXp(XP_PER_QUIZ_CORRECT, "quiz");
      } else {
        awardXp(XP_PER_QUIZ_RETRY_CORRECT, "quiz-retry");
      }
    } else {
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      if (nextAttempts >= 2) setLocked(true);
    }
  };

  const next = () => {
    if (idx + 1 < questions.length) {
      setIdx(idx + 1);
      setSelected(null);
      setAttempts(0);
      setLocked(false);
    } else {
      setDone(true);
      saveQuiz({ topicId, score, total: questions.length, at: Date.now() });
    }
  };

  const restart = () => {
    setIdx(0);
    setSelected(null);
    setAttempts(0);
    setLocked(false);
    setScore(0);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    const verdict = pct >= 80 ? "Crushing it 🚀" : pct >= 60 ? "Solid foundation 👍" : "Keep practicing 💪";
    return (
      <div className="px-4 lg:px-8 py-10 max-w-xl mx-auto text-center">
        <div className="rounded-3xl border border-border bg-card shadow-card p-8 animate-scale-in">
          <div className="text-sm text-muted-foreground">{topicTitle} quiz complete</div>
          <div className="text-6xl font-bold text-gradient mt-3">{pct}%</div>
          <div className="text-sm text-muted-foreground mt-1">{score} / {questions.length} correct</div>
          <p className="mt-4 font-medium">{verdict}</p>
          <div className="flex gap-2 justify-center mt-6">
            <button onClick={restart} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">
              <RotateCcw className="size-4" /> Retake
            </button>
            <Link to="/quiz" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium">
              All quizzes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 lg:px-8 py-6 lg:py-8 max-w-2xl mx-auto">
      <Link to="/quiz" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="size-3.5" /> All quizzes
      </Link>

      <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
        <span>{topicTitle}</span>
        <span>Question {idx + 1} / {questions.length}</span>
      </div>
      <div className="h-1.5 rounded-full bg-secondary overflow-hidden mb-6">
        <div className="h-full bg-gradient-primary transition-[width]" style={{ width: `${((idx + (locked ? 1 : 0)) / questions.length) * 100}%` }} />
      </div>

      <div className="rounded-2xl border border-border bg-card shadow-card p-5 lg:p-6 animate-fade-in">
        <h2 className="text-lg font-semibold leading-snug">{q.q}</h2>

        <div className="space-y-2 mt-5">
          {q.options.map((opt, i) => {
            const isCorrect = i === q.correct;
            const isPicked = selected === i;
            const showCorrect = locked && isCorrect;
            const showWrongPick = isPicked && selected !== q.correct;
            return (
              <button
                key={i}
                onClick={() => choose(i)}
                disabled={locked}
                className={cn(
                  "w-full text-left px-4 py-3 rounded-xl border text-sm transition-all flex items-center gap-3",
                  !locked && !showWrongPick && "border-border hover:border-primary hover:bg-primary/5",
                  showCorrect && "border-success bg-success/10",
                  showWrongPick && "border-destructive bg-destructive/10",
                  locked && !showCorrect && !isPicked && "border-border opacity-60",
                )}
              >
                <span className={cn(
                  "size-6 rounded-full border flex items-center justify-center text-xs font-mono shrink-0",
                  showCorrect ? "bg-success border-success text-success-foreground" :
                  showWrongPick ? "bg-destructive border-destructive text-destructive-foreground" :
                  "border-border"
                )}>
                  {showCorrect ? <Check className="size-3.5" /> :
                   showWrongPick ? <X className="size-3.5" /> :
                   String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1">{opt}</span>
              </button>
            );
          })}
        </div>

        {!locked && attempts > 0 && (
          <div className="mt-4 p-3 rounded-xl bg-warning/10 border border-warning/40 text-sm text-warning font-medium animate-fade-in">
            Not quite — try once more for +5 XP.
          </div>
        )}

        {locked && (
          <div className="mt-5 p-4 rounded-xl bg-secondary/60 border border-border animate-fade-in">
            <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Explanation</div>
            <p className="text-sm leading-relaxed">{q.explanation}</p>
          </div>
        )}

        {locked && (
          <button
            onClick={next}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            {idx + 1 < questions.length ? "Next question" : "See results"}
          </button>
        )}
      </div>
    </div>
  );
}
