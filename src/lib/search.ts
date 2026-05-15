import Fuse from "fuse.js";
import { topics } from "@/data/topics";
import type { Topic } from "@/lib/types";

export interface SearchEntry {
  kind: "topic" | "section" | "interview";
  topicId: string;
  topicTitle: string;
  itemId?: string;
  title: string;
  subtitle?: string;
  body?: string;
}

function buildIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];
  for (const t of topics as Topic[]) {
    entries.push({
      kind: "topic",
      topicId: t.id,
      topicTitle: t.title,
      title: t.title,
      subtitle: t.short,
      body: t.description,
    });
    for (const tab of t.tabs) {
      for (const s of tab.sections) {
        entries.push({
          kind: "section",
          topicId: t.id,
          topicTitle: t.title,
          itemId: s.id,
          title: s.title,
          subtitle: `${t.title} · ${tab.label}`,
          body: [s.body, s.code].filter(Boolean).join(" "),
        });
      }
    }
    for (const q of t.interview) {
      entries.push({
        kind: "interview",
        topicId: t.id,
        topicTitle: t.title,
        itemId: q.id,
        title: q.question,
        subtitle: `${t.title} · Interview`,
        body: q.answer,
      });
    }
  }
  return entries;
}

const entries = buildIndex();
export const fuse = new Fuse(entries, {
  keys: [
    { name: "title", weight: 0.6 },
    { name: "subtitle", weight: 0.2 },
    { name: "body", weight: 0.2 },
  ],
  threshold: 0.35,
  ignoreLocation: true,
});

export function search(q: string, limit = 12): SearchEntry[] {
  if (!q.trim()) return [];
  return fuse.search(q, { limit }).map((r) => r.item);
}

export const allEntries = entries;
