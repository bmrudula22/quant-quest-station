import { create } from "zustand";
import { persist } from "zustand/middleware";

export type BookmarkKind = "topic" | "section" | "interview" | "quiz";

export interface Bookmark {
  kind: BookmarkKind;
  topicId: string;
  itemId?: string; // section id, interview id
  title: string;
  subtitle?: string;
  addedAt: number;
}

interface BookmarksState {
  items: Bookmark[];
  toggle: (b: Omit<Bookmark, "addedAt">) => void;
  has: (kind: BookmarkKind, topicId: string, itemId?: string) => boolean;
  clear: () => void;
}

export const useBookmarks = create<BookmarksState>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (b) => {
        const exists = get().items.find(
          (x) => x.kind === b.kind && x.topicId === b.topicId && x.itemId === b.itemId,
        );
        if (exists) {
          set({
            items: get().items.filter(
              (x) => !(x.kind === b.kind && x.topicId === b.topicId && x.itemId === b.itemId),
            ),
          });
        } else {
          set({ items: [{ ...b, addedAt: Date.now() }, ...get().items] });
        }
      },
      has: (kind, topicId, itemId) =>
        get().items.some((x) => x.kind === kind && x.topicId === topicId && x.itemId === itemId),
      clear: () => set({ items: [] }),
    }),
    { name: "dapcs:bookmarks" },
  ),
);
