import { createFileRoute, Link } from "@tanstack/react-router";
import { quizzes } from "@/data/quizzes";
import { getTopic } from "@/data/topics";
import * as Icons from "lucide-react";
import { Brain, ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useProgress } from "@/store/progress";
import bank from "@/data/quizBank.json";


export const Route = createFileRoute("/quiz/")({
  head: () => ({
    meta: [
      { title: "Quizzes — Data Analyst Pocket Cheat Sheet" },
      { name: "description", content: "Quick MCQ quizzes for SQL, Python, Pandas and Excel." },
      { property: "og:title", content: "Quizzes" },
      { property: "og:description", content: "Quick MCQ quizzes for SQL, Python, Pandas and Excel." },
    ],
  }),
  component: QuizIndex,
});

function QuizIndex() {
  const scores = useProgress((s) => s.scores);
  const best = (topicId: string) =>
    scores
      .filter((s) => s.topicId === topicId)
      .reduce((m, s) => (s.score / s.total > m ? s.score / s.total : m), 0);

  return (
    <div className="px-4 lg:px-8 py-6 lg:py-8 max-w-5xl mx-auto">
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
          <Brain className="size-3.5" /> Quiz mode
        </div>
        <h1 className="text-2xl lg:text-3xl font-bold mt-3">Test your knowledge</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Pick a topic. Each quiz is 6–8 multiple choice questions with instant feedback.
        </p>
      </div>

      <Link
        to="/quiz/bank"
        className="group block mb-6 rounded-2xl border border-primary/40 bg-gradient-to-br from-primary/10 to-primary/5 p-5 shadow-card hover-lift"
      >
        <div className="flex items-center gap-3">
          <div className="size-11 rounded-xl flex items-center justify-center bg-primary text-primary-foreground">
            <Sparkles className="size-5" />
          </div>
          <div className="flex-1">
            <div className="font-semibold">Interview prep bank</div>
            <div className="text-xs text-muted-foreground">
              {(bank as { questions: unknown[] }).questions.length} MCQs · filter by SQL / Python / Pandas / Excel / NumPy / Data Viz · with explanations
            </div>
          </div>
          <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
        </div>
      </Link>

      <Link
        to="/quiz/rapidfire"
        className="group block mb-6 rounded-2xl border border-primary/40 bg-gradient-to-br from-primary/10 to-primary/5 p-5 shadow-card hover-lift"
      >
        <div className="flex items-center gap-3">
          <div className="size-11 rounded-xl flex items-center justify-center bg-primary text-primary-foreground">
            <Icons.Zap className="size-5" />
          </div>
          <div className="flex-1">
            <div className="font-semibold">Rapid-Fire Mode</div>
            <div className="text-xs text-muted-foreground">
              5 / 10 / 20 questions · 45s or 60s per question · no pause, no peeking
            </div>
          </div>
          <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
        </div>
      </Link>


      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.keys(quizzes).map((id) => {
          const t = getTopic(id);
          if (!t) return null;
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[t.icon] ?? Icons.BookOpen;
          const b = best(id);
          return (
            <Link
              key={id}
              to="/quiz/$topicId"
              params={{ topicId: id }}
              className="group rounded-2xl border border-border bg-card p-5 shadow-card hover-lift flex items-start gap-3"
            >
              <div className={cn("size-11 rounded-xl flex items-center justify-center bg-gradient-to-br text-white", t.color)}>
                <Icon className="size-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold">{t.title}</div>
                <div className="text-xs text-muted-foreground">
                  {quizzes[id].length} questions
                  {b > 0 && <> · best {Math.round(b * 100)}%</>}
                </div>
              </div>
              <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
