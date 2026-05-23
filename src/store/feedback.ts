import { create } from "zustand";
import { persist } from "zustand/middleware";

export type FeedbackType = "suggestion" | "bug" | "learning" | "topic";

export interface FeedbackEntry {
  id: string;
  type: FeedbackType;
  name?: string;
  email?: string;
  message: string;
  createdAt: number;
}

interface FeedbackState {
  submissions: FeedbackEntry[];
  addFeedback: (entry: Omit<FeedbackEntry, "id" | "createdAt">) => void;
  clear: () => void;
}

export const useFeedback = create<FeedbackState>()(
  persist(
    (set) => ({
      submissions: [],
      addFeedback: (entry) =>
        set((s) => ({
          submissions: [
            { ...entry, id: crypto.randomUUID(), createdAt: Date.now() },
            ...s.submissions,
          ].slice(0, 50),
        })),
      clear: () => set({ submissions: [] }),
    }),
    { name: "dapcs:feedback" },
  ),
);

export const feedbackTypeLabels: Record<FeedbackType, string> = {
  suggestion: "Suggestion",
  bug: "Bug report",
  learning: "Learning feedback",
  topic: "New topic request",
};
