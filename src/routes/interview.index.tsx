import { createFileRoute, Link } from "@tanstack/react-router";
import { topics } from "@/data/topics";
import { MessagesSquare, ArrowRight } from "lucide-react";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/interview/")({
  head: () => ({
    meta: [
      { title: "Interview Preparation — Data Analyst Pocket Cheat Sheet" },
      { name: "description", content: "Common data analyst interview questions for SQL, Python, Pandas and Excel." },
      { property: "og:title", content: "Interview Preparation — Data Analyst Pocket Cheat Sheet" },
      { property: "og:description", content: "Common data analyst interview questions and answers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: InterviewIndex,
});

function InterviewIndex() {
  const withQ = topics.filter((t) => t.interview.length > 0);
  return (
    <div className="px-4 lg:px-8 py-6 lg:py-8 max-w-5xl mx-auto">
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
          <MessagesSquare className="size-3.5" /> Interview Prep
        </div>
        <h1 className="text-2xl lg:text-3xl font-bold mt-3">Interview Preparation</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Pick a topic to drill the most-asked questions in data analyst interviews.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {withQ.map((t) => {
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[t.icon] ?? Icons.BookOpen;
          return (
            <Link
              key={t.id}
              to="/interview/$topicId"
              params={{ topicId: t.id }}
              className="group rounded-2xl border border-border bg-card p-5 shadow-card hover-lift flex items-start gap-3"
            >
              <div className={cn("size-11 rounded-xl flex items-center justify-center bg-gradient-to-br text-white", t.color)}>
                <Icon className="size-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold">{t.title}</div>
                <div className="text-xs text-muted-foreground">{t.interview.length} questions</div>
              </div>
              <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
