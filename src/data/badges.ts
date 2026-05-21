import type { ProgressState } from "@/store/progress";

export interface BadgeDef {
  id: string;
  label: string;
  desc: string;
  icon: string; // lucide name
  check: (s: Pick<ProgressState, "read" | "scores" | "streak" | "xp" | "history">) => boolean;
}

export const badges: BadgeDef[] = [
  { id: "starter", label: "First Steps", desc: "Read your first section", icon: "Footprints",
    check: (s) => Object.keys(s.read).length >= 1 },
  { id: "ten", label: "Knowledge Builder", desc: "Read 10 sections", icon: "BookOpen",
    check: (s) => Object.keys(s.read).length >= 10 },
  { id: "fifty", label: "Cheat Master", desc: "Read 50 sections", icon: "BookMarked",
    check: (s) => Object.keys(s.read).length >= 50 },
  { id: "streak3", label: "Warming Up", desc: "3-day streak", icon: "Flame",
    check: (s) => s.streak.count >= 3 },
  { id: "streak7", label: "Weekly Warrior", desc: "7-day streak", icon: "Flame",
    check: (s) => s.streak.count >= 7 },
  { id: "streak30", label: "Iron Will", desc: "30-day streak", icon: "Trophy",
    check: (s) => s.streak.count >= 30 },
  { id: "quiz1", label: "Quiz Curious", desc: "Take your first quiz", icon: "Brain",
    check: (s) => s.scores.length >= 1 },
  { id: "quizmaster", label: "Quiz Master", desc: "Score 90%+ on a quiz", icon: "Award",
    check: (s) => s.scores.some((q: { score: number; total: number }) => q.total > 0 && q.score / q.total >= 0.9) },
  { id: "perfect", label: "Perfectionist", desc: "100% on a quiz", icon: "Sparkles",
    check: (s) => s.scores.some((q: { score: number; total: number }) => q.score === q.total && q.total > 0) },
  { id: "lvl5", label: "Level 5", desc: "Reach level 5", icon: "Star",
    check: (s) => s.xp >= 1600 },
  { id: "lvl10", label: "Level 10", desc: "Reach level 10", icon: "Crown",
    check: (s) => s.xp >= 8100 },
  { id: "nightowl", label: "Night Owl", desc: "Learn after midnight", icon: "Moon",
    check: (s) => Object.values(s.history).some((h) => h?.nightOwl) },
];
