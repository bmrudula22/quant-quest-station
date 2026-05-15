import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface QuizScore {
  topicId: string;
  score: number;
  total: number;
  at: number;
}

interface ProgressState {
  read: Record<string, true>; // key = `${topicId}:${sectionId}`
  recent: { topicId: string; at: number }[];
  scores: QuizScore[];
  streak: { count: number; lastDay: string };
  markRead: (topicId: string, sectionId: string) => void;
  unmarkRead: (topicId: string, sectionId: string) => void;
  isRead: (topicId: string, sectionId: string) => boolean;
  visit: (topicId: string) => void;
  pingStreak: () => void;
  saveQuiz: (s: QuizScore) => void;
  reset: () => void;
}

const todayKey = () => new Date().toISOString().slice(0, 10);

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      read: {},
      recent: [],
      scores: [],
      streak: { count: 0, lastDay: "" },
      markRead: (t, s) => set({ read: { ...get().read, [`${t}:${s}`]: true } }),
      unmarkRead: (t, s) => {
        const next = { ...get().read };
        delete next[`${t}:${s}`];
        set({ read: next });
      },
      isRead: (t, s) => !!get().read[`${t}:${s}`],
      visit: (topicId) => {
        const recent = [{ topicId, at: Date.now() }, ...get().recent.filter((r) => r.topicId !== topicId)].slice(0, 6);
        set({ recent });
        get().pingStreak();
      },
      pingStreak: () => {
        const today = todayKey();
        const { streak } = get();
        if (streak.lastDay === today) return;
        const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
        const nextCount = streak.lastDay === yesterday ? streak.count + 1 : 1;
        set({ streak: { count: nextCount, lastDay: today } });
      },
      saveQuiz: (s) => set({ scores: [s, ...get().scores].slice(0, 50) }),
      reset: () => set({ read: {}, recent: [], scores: [], streak: { count: 0, lastDay: "" } }),
    }),
    { name: "dapcs:progress" },
  ),
);

export function topicProgress(topicId: string, totalSections: number): number {
  if (totalSections === 0) return 0;
  const read = useProgress.getState().read;
  const done = Object.keys(read).filter((k) => k.startsWith(topicId + ":")).length;
  return Math.min(100, Math.round((done / totalSections) * 100));
}
