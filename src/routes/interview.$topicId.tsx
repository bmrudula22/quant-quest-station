import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getTopic } from "@/data/topics";
import { DifficultyBadge } from "@/components/DifficultyBadge";
import { BookmarkButton } from "@/components/BookmarkButton";
import { ArrowLeft } from "lucide-react";
import type { Topic } from "@/lib/types";

export const Route = createFileRoute("/interview/$topicId")({
  loader: ({ params }) => {
    const topic = getTopic(params.topicId);
    if (!topic) throw notFound();
    return { topic };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.topic.title} Interview Questions — Data Analyst Pocket Cheat Sheet` },
      { name: "description", content: `Common ${loaderData?.topic.title} interview questions for data analysts.` },
      { property: "og:title", content: `${loaderData?.topic.title} Interview Questions` },
      { property: "og:description", content: `Common ${loaderData?.topic.title} interview questions for data analysts.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  notFoundComponent: () => (
    <div className="p-8 text-center text-muted-foreground">Topic not found.</div>
  ),
  errorComponent: ({ error }) => <div className="p-8 text-center text-destructive">{(error as Error).message}</div>,
  component: InterviewTopic,
});

function InterviewTopic() {
  const { topic } = Route.useLoaderData() as { topic: Topic };

  return (
    <div className="px-4 lg:px-8 py-6 lg:py-8 max-w-3xl mx-auto">
      <Link to="/interview" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="size-3.5" /> All interview topics
      </Link>

      <h1 className="text-2xl lg:text-3xl font-bold">{topic.title} Interview Questions</h1>
      <p className="text-sm text-muted-foreground mt-1">
        {topic.interview.length} questions · click any question to reveal the answer.
      </p>

      <div className="space-y-3 mt-6">
        {topic.interview.map((q) => (
          <details key={q.id} className="group rounded-xl border border-border bg-card p-4 shadow-card">
            <summary className="flex items-start gap-2 cursor-pointer list-none">
              <DifficultyBadge level={q.difficulty} className="mt-0.5" />
              <span className="font-medium flex-1">{q.question}</span>
              <BookmarkButton
                kind="interview"
                topicId={topic.id}
                itemId={q.id}
                title={q.question}
                subtitle={`${topic.title} interview`}
                size="sm"
              />
              <span className="text-muted-foreground text-xs group-open:rotate-180 transition-transform mt-1">▾</span>
            </summary>
            <p className="text-sm text-muted-foreground mt-3 pl-1 leading-relaxed">{q.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
