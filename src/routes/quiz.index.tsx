import { createFileRoute } from "@tanstack/react-router";
import { QuizArena } from "@/components/QuizArena";

export const Route = createFileRoute("/quiz/")({
  head: () => ({
    meta: [
      { title: "Quizzes — Data Analyst Pocket Cheat Sheet" },
      { name: "description", content: "Interview MCQs for SQL, Python, Pandas, Excel, NumPy and Data Viz — untimed or 45s/60s rounds." },
      { property: "og:title", content: "Quizzes — Data Analyst Pocket Cheat Sheet" },
      { property: "og:description", content: "Pick a topic, round length and pace. Untimed practice or timed placement drills." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: QuizIndex,
});

function QuizIndex() {
  return <QuizArena />;
}
