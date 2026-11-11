import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "sonner";
import { levelFromXp, XP_DAILY_STREAK_BONUS, XP_PER_SECTION } from "@/lib/xp";

const REASON_LABELS: Record<string, string> = {
  section: "Section read",
  quiz: "Correct answer",
  "quiz-retry": "Got it on retry",
  streak: "Daily login streak",
  "mark-known": "Marked as known",
  topic: "Topic complete",
};

function xpToast(amount: number, reason?: string) {
  if (typeof window === "undefined" || amount <= 0) return;
  const label = (reason && REASON_LABELS[reason]) || "XP earned";
  toast.success(`+${amount} XP`, { description: label, duration: 2200 });
}

export interface QuizScore {
  topicId: string;
  score: number;
  total: number;
  at: number;
}

export interface DayEntry {
  xp: number;
  sections: number;
  nightOwl?: boolean;
}

export interface ProgressState {
  read: Record<string, true>;
  recent: { topicId: string; at: number }[];
  scores: QuizScore[];
  streak: { count: number; lastDay: string };
  xp: number;
  level: number;
  history: Record<string, DayEntry>; // date YYYY-MM-DD -> entry
  earnedBadges: string[];
  notifyTopics: string[];
  markRead: (topicId: string, sectionId: string) => void;
  unmarkRead: (topicId: string, sectionId: string) => void;
  isRead: (topicId: string, sectionId: string) => boolean;
  visit: (topicId: string) => void;
  pingStreak: () => void;
  saveQuiz: (s: QuizScore) => void;
  toggleNotify: (topicId: string) => void;
  awardXp: (amount: number, reason?: string) => { leveledUp: boolean; level: number };
  reset: () => void;
  signedIn: boolean;
  setSignedIn: (v: boolean) => void;
}

let guestNoticeShown = false;
function guestXpNotice() {
  if (typeof window === "undefined" || guestNoticeShown) return;
  guestNoticeShown = true;
  toast("Sign in to earn XP", {
    description: "XP, streaks and levels are saved only when you're signed in.",
    action: { label: "Sign in", onClick: () => window.location.assign("/auth") },
    duration: 4000,
  });
}

const todayKey = () => new Date().toISOString().slice(0, 10);

function recordDay(history: Record<string, DayEntry>, xp: number, sections: number): Record<string, DayEntry> {
  const key = todayKey();
  const hr = new Date().getHours();
  const prev = history[key] ?? { xp: 0, sections: 0 };
  return {
    ...history,
    [key]: {
      xp: prev.xp + xp,
      sections: prev.sections + sections,
      nightOwl: prev.nightOwl || hr >= 0 && hr < 5,
    },
  };
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      read: {},
      recent: [],
      scores: [],
      streak: { count: 0, lastDay: "" },
      xp: 0,
      level: 1,
      history: {},
      earnedBadges: [],
      notifyTopics: [],
      signedIn: false,
      setSignedIn: (v) => set({ signedIn: v }),

      markRead: (t, s) => {
        const key = `${t}:${s}`;
        if (get().read[key]) return;
        const read = { ...get().read, [key]: true as const };
        // bump section count for today; xp/history bump is handled inside awardXp
        const today = todayKey();
        const prev = get().history[today] ?? { xp: 0, sections: 0 };
        const history = { ...get().history, [today]: { ...prev, sections: prev.sections + 1 } };
        set({ read, history });
        get().awardXp(XP_PER_SECTION, "section");
      },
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
        if (!get().signedIn) return;
        const today = todayKey();
        const { streak } = get();
        if (streak.lastDay === today) return;
        const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
        const nextCount = streak.lastDay === yesterday ? streak.count + 1 : 1;
        set({ streak: { count: nextCount, lastDay: today } });
        get().awardXp(XP_DAILY_STREAK_BONUS, "streak");
      },
      saveQuiz: (s) => {
        set({ scores: [s, ...get().scores].slice(0, 50) });
        // XP is awarded per-question in the quiz UI to support first-try vs retry rewards.
      },
      toggleNotify: (topicId) => {
        const has = get().notifyTopics.includes(topicId);
        set({
          notifyTopics: has
            ? get().notifyTopics.filter((t) => t !== topicId)
            : [...get().notifyTopics, topicId],
        });
      },
      awardXp: (amount, reason) => {
        if (!get().signedIn) {
          guestXpNotice();
          return { leveledUp: false, level: get().level };
        }
        const prevLevel = get().level;
        const xp = get().xp + amount;
        const level = levelFromXp(xp);
        const history = recordDay(get().history, amount, 0);
        set({ xp, level, history });
        xpToast(amount, reason);
        return { leveledUp: level > prevLevel, level };
      },
      reset: () =>
        set({
          read: {},
          recent: [],
          scores: [],
          streak: { count: 0, lastDay: "" },
          xp: 0,
          level: 1,
          history: {},
          earnedBadges: [],
          notifyTopics: [],
        }),
    }),
    {
      name: "dapcs:progress",
      partialize: (state) => {
        const { signedIn: _s, setSignedIn: _f, ...rest } = state;
        return rest;
      },
    },
  ),
);

export function topicProgress(topicId: string, totalSections: number): number {
  if (totalSections === 0) return 0;
  const read = useProgress.getState().read;
  const done = Object.keys(read).filter((k) => k.startsWith(topicId + ":")).length;
  return Math.min(100, Math.round((done / totalSections) * 100));
}
