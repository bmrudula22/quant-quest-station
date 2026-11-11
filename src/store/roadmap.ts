import { create } from "zustand";
import { persist } from "zustand/middleware";

interface RoadmapState {
  stars: Record<string, number>;
  setStars: (levelId: string, s: number) => void;
  reset: () => void;
}

export const useRoadmap = create<RoadmapState>()(
  persist(
    (set) => ({
      stars: {},
      setStars: (id, s) => set((st) => ({ stars: { ...st.stars, [id]: Math.max(st.stars[id] ?? 0, s) } })),
      reset: () => set({ stars: {} }),
    }),
    { name: "dapcs:roadmap" },
  ),
);
