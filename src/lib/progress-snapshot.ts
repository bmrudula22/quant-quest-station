import { z } from "zod";
import { levelFromXp } from "@/lib/xp";
import { useProgress } from "@/store/progress";
import { useRoadmap } from "@/store/roadmap";

const count = z.number().finite().nonnegative();
export const snapshotSchema = z.object({
  read: z.record(z.literal(true)).default({}),
  recent: z.array(z.object({ topicId: z.string(), at: count })).default([]),
  scores: z.array(z.object({ topicId: z.string(), score: count, total: count, at: count })).default([]),
  streak: z.object({ count, lastDay: z.string() }).default({ count: 0, lastDay: "" }),
  xp: count.default(0),
  history: z.record(z.object({ xp: count, sections: count, nightOwl: z.boolean().optional() })).default({}),
  earnedBadges: z.array(z.string()).default([]),
  notifyTopics: z.array(z.string()).default([]),
  stars: z.record(count).default({}),
});
export type ProgressSnapshot = z.infer<typeof snapshotSchema>;

export function captureProgress(): ProgressSnapshot {
  const { read, recent, scores, streak, xp, history, earnedBadges, notifyTopics } = useProgress.getState();
  return { read, recent, scores, streak, xp, history, earnedBadges, notifyTopics, stars: useRoadmap.getState().stars };
}

export function applyProgress(snapshot: ProgressSnapshot) {
  const { stars, ...progress } = snapshot;
  useProgress.setState({ ...progress, level: levelFromXp(progress.xp) });
  useRoadmap.setState({ stars });
}

// Merge shared achievements without re-awarding XP when the same backup is restored.
export function mergeProgress(a: ProgressSnapshot, b: ProgressSnapshot): ProgressSnapshot {
  const history = { ...a.history };
  for (const [day, entry] of Object.entries(b.history)) {
    const old = history[day];
    history[day] = {
      xp: Math.max(old?.xp ?? 0, entry.xp),
      sections: Math.max(old?.sections ?? 0, entry.sections),
      nightOwl: Boolean(old?.nightOwl || entry.nightOwl),
    };
  }
  const stars = { ...a.stars };
  for (const [id, value] of Object.entries(b.stars)) stars[id] = Math.max(stars[id] ?? 0, value);
  const scores = [...new Map([...a.scores, ...b.scores].map((s) => [`${s.topicId}:${s.at}`, s])).values()]
    .sort((x, y) => y.at - x.at).slice(0, 50);
  const recent = [...new Map([...a.recent, ...b.recent].sort((x, y) => x.at - y.at).map((r) => [r.topicId, r])).values()]
    .sort((x, y) => y.at - x.at).slice(0, 6);
  return {
    read: { ...a.read, ...b.read }, recent, scores, history, stars,
    xp: Math.max(a.xp, b.xp, Object.values(history).reduce((sum, day) => sum + day.xp, 0)),
    streak: a.streak.lastDay > b.streak.lastDay ? a.streak : b.streak.lastDay > a.streak.lastDay ? b.streak
      : { lastDay: a.streak.lastDay, count: Math.max(a.streak.count, b.streak.count) },
    earnedBadges: [...new Set([...a.earnedBadges, ...b.earnedBadges])],
    notifyTopics: [...new Set([...a.notifyTopics, ...b.notifyTopics])],
  };
}