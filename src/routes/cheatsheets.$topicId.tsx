import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import * as Icons from "lucide-react";
import { getTopic } from "@/data/topics";
import { DifficultyBadge } from "@/components/DifficultyBadge";
import { BookmarkButton } from "@/components/BookmarkButton";
import { SectionRenderer } from "@/components/SectionRenderer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useProgress } from "@/store/progress";
import { useEffect } from "react";
import { ArrowLeft, Clock, Brain, MessagesSquare, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/cheatsheets/$topicId")({
  loader: ({ params }) => {
    const topic = getTopic(params.topicId);
    if (!topic) throw notFound();
    return { topic };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.topic.title} Cheat Sheet — Data Analyst Pocket Cheat Sheet` },
      { name: "description", content: loaderData?.topic.description ?? "" },
      { property: "og:title", content: `${loaderData?.topic.title} Cheat Sheet` },
      { property: "og:description", content: loaderData?.topic.description ?? "" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  notFoundComponent: () => (
    <div className="p-8 text-center">
      <p className="text-muted-foreground">Topic not found.</p>
      <Link to="/cheatsheets" className="text-primary hover:underline mt-2 inline-block">Back to cheat sheets</Link>
    </div>
  ),
  errorComponent: ({ error }) => <div className="p-8 text-center text-destructive">{(error as Error).message}</div>,
  component: TopicPage,
});

function TopicPage() {
  const data = Route.useLoaderData() as { topic: import("@/lib/types").Topic };
  const topic = data.topic;
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[topic.icon] ?? Icons.BookOpen;
  const visit = useProgress((s) => s.visit);

  useEffect(() => {
    visit(topic.id);
  }, [topic.id, visit]);

  const total = topic.tabs.reduce((n, t) => n + t.sections.length, 0);
  const read = useProgress((s) => Object.keys(s.read).filter((k) => k.startsWith(topic.id + ":")).length);
  const pct = total ? Math.round((read / total) * 100) : 0;

  return (
    <div className="px-4 lg:px-8 py-6 lg:py-8 max-w-5xl mx-auto">
      <Link to="/cheatsheets" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="size-3.5" /> All cheat sheets
      </Link>

      {/* Header */}
      <div className="rounded-3xl border border-border bg-card shadow-card p-6 lg:p-8 relative overflow-hidden">
        <div className={cn("absolute -top-16 -right-16 size-48 rounded-full bg-gradient-to-br opacity-15 blur-3xl", topic.color)} />
        <div className="flex items-start gap-4 relative">
          <div className={cn("size-14 rounded-2xl flex items-center justify-center bg-gradient-to-br text-white shadow-md", topic.color)}>
            <Icon className="size-7" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl lg:text-3xl font-bold">{topic.title}</h1>
              {topic.comingSoon && (
                <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-muted text-muted-foreground">Coming soon</span>
              )}
            </div>
            <p className="text-sm text-muted-foreground mt-1">{topic.description}</p>
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              <DifficultyBadge level={topic.difficulty} />
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="size-3" /> ~{topic.estMinutes} min
              </span>
              <span className="text-xs text-muted-foreground">· {total} sections</span>
            </div>
          </div>
          <BookmarkButton kind="topic" topicId={topic.id} title={topic.title} subtitle={topic.short} />
        </div>

        {!topic.comingSoon && (
          <div className="mt-5 relative">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
              <span>Your progress</span>
              <span>{read} / {total} sections · {pct}%</span>
            </div>
            <div className="h-2 rounded-full bg-secondary overflow-hidden">
              <div className="h-full bg-gradient-primary transition-[width]" style={{ width: `${pct}%` }} />
            </div>
          </div>
        )}

        <div className="flex gap-2 mt-5 relative">
          <Link
            to="/quiz"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            <Brain className="size-4" /> Take quiz
          </Link>
          <Link
            to="/interview/$topicId"
            params={{ topicId: topic.id }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-secondary transition-colors"
          >
            <MessagesSquare className="size-4" /> Interview prep
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6">
        <Tabs defaultValue={topic.tabs[0]?.id}>
          <TabsList className="w-full overflow-x-auto justify-start no-scrollbar h-auto flex-wrap">
            {topic.tabs.map((t) => (
              <TabsTrigger key={t.id} value={t.id} className="text-xs sm:text-sm">
                {t.label}
              </TabsTrigger>
            ))}
            <TabsTrigger value="__interview" className="text-xs sm:text-sm">Interview</TabsTrigger>
            {topic.useCases.length > 0 && <TabsTrigger value="__use" className="text-xs sm:text-sm">Use Cases</TabsTrigger>}
          </TabsList>

          {topic.tabs.map((t) => (
            <TabsContent key={t.id} value={t.id} className="space-y-8 mt-6">
              {t.sections.map((s) => (
                <SectionRenderer key={s.id} topicId={topic.id} section={s} />
              ))}
            </TabsContent>
          ))}

          <TabsContent value="__interview" className="space-y-3 mt-6">
            {topic.interview.length === 0 ? (
              <p className="text-sm text-muted-foreground">No questions yet for this topic.</p>
            ) : (
              topic.interview.map((q) => (
                <details key={q.id} className="group rounded-xl border border-border bg-card p-4">
                  <summary className="flex items-start gap-2 cursor-pointer list-none">
                    <DifficultyBadge level={q.difficulty} className="mt-0.5" />
                    <span className="font-medium flex-1">{q.question}</span>
                    <span className="text-muted-foreground text-xs group-open:rotate-180 transition-transform">▾</span>
                  </summary>
                  <p className="text-sm text-muted-foreground mt-3 pl-1 leading-relaxed">{q.answer}</p>
                </details>
              ))
            )}
          </TabsContent>

          {topic.useCases.length > 0 && (
            <TabsContent value="__use" className="space-y-3 mt-6">
              {topic.useCases.map((u, i) => (
                <div key={i} className="flex gap-3 rounded-xl border border-border bg-card p-4">
                  <Briefcase className="size-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-sm leading-relaxed">{u}</p>
                </div>
              ))}
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
}
