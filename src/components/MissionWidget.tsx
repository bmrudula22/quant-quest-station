import { Link } from "@tanstack/react-router";
import { useProgress } from "@/store/progress";
import { topics } from "@/data/topics";
import { Target, ArrowRight } from "lucide-react";

export function MissionWidget() {
  const read = useProgress((s) => s.read);
  const recent = useProgress((s) => s.recent);

  // Find next section to read: prefer most recently visited incomplete topic, else first incomplete core topic
  const candidates = topics.filter((t) => !t.comingSoon);
  const recentTopicId = recent[0]?.topicId;
  const ordered = [
    ...candidates.filter((t) => t.id === recentTopicId),
    ...candidates.filter((t) => t.id !== recentTopicId),
  ];

  let mission: { topicId: string; topicTitle: string; sectionId: string; sectionTitle: string; tabId: string } | null = null;
  outer: for (const topic of ordered) {
    for (const tab of topic.tabs) {
      for (const section of tab.sections) {
        if (!read[`${topic.id}:${section.id}`]) {
          mission = {
            topicId: topic.id,
            topicTitle: topic.title,
            sectionId: section.id,
            sectionTitle: section.title,
            tabId: tab.id,
          };
          break outer;
        }
      }
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-card relative overflow-hidden">
      <div className="absolute -top-12 -right-12 size-32 rounded-full bg-primary/10 blur-3xl" />
      <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wider relative">
        <Target className="size-4 text-primary" /> Today's mission
      </div>
      {mission ? (
        <Link
          to="/cheatsheets/$topicId"
          params={{ topicId: mission.topicId }}
          className="mt-2 block group relative"
        >
          <div className="text-xs text-muted-foreground">{mission.topicTitle}</div>
          <div className="text-base font-semibold mt-0.5 group-hover:text-primary transition-colors">
            {mission.sectionTitle}
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
            Start now <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </Link>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground relative">
          🎉 You've read every core section. Try a quiz to lock it in.
        </p>
      )}
    </div>
  );
}
