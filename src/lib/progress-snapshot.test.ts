import { describe, expect, it } from "vitest";
import { mergeProgress, snapshotSchema } from "./progress-snapshot";

describe("progress backup merge", () => {
  it("preserves guest sections, XP and quest stars when joining an existing account", () => {
    const guest = snapshotSchema.parse({ xp: 30, read: { "sql:select": true }, stars: { excel1: 2 } });
    const account = snapshotSchema.parse({ xp: 100, read: { "python:lists": true }, stars: { excel1: 3, sql1: 1 } });
    const merged = mergeProgress(guest, account);
    expect(merged.xp).toBe(100);
    expect(merged.read).toEqual({ "sql:select": true, "python:lists": true });
    expect(merged.stars).toEqual({ excel1: 3, sql1: 1 });
  });
  it("does not double XP or quiz scores when restoring the same backup repeatedly", () => {
    const save = snapshotSchema.parse({ xp: 15, scores: [{ topicId: "sql", score: 1, total: 5, at: 123 }] });
    expect(mergeProgress(save, save)).toEqual(save);
  });
});