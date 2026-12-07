import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("sonner", () => ({ toast: { success: vi.fn() } }));
const storage = new Map<string, string>();
vi.stubGlobal("localStorage", {
  getItem: (key: string) => storage.get(key) ?? null,
  setItem: (key: string, value: string) => storage.set(key, value),
  removeItem: (key: string) => storage.delete(key),
});
vi.stubGlobal("window", { localStorage: globalThis.localStorage });
const { useProgress } = await import("./progress");

beforeEach(() => {
  useProgress.getState().reset();
  useProgress.getState().setSignedIn(false);
});

describe("guest-first progress", () => {
  it("awards a guest 15 XP for a correct quiz answer", () => {
    useProgress.getState().awardXp(15, "quiz");
    expect(useProgress.getState().xp).toBe(15);
  });
  it("tracks guest daily streaks only once per day", () => {
    useProgress.getState().pingStreak();
    useProgress.getState().pingStreak();
    expect(useProgress.getState().streak.count).toBe(1);
    expect(useProgress.getState().xp).toBe(20);
  });
  it("persists guest progress after a reload", async () => {
    useProgress.getState().markRead("sql", "select");
    const saved = storage.get("dapcs:progress");
    expect(saved).toBeDefined();
    useProgress.setState({ xp: 0, read: {} }, false);
    // Restore the persisted guest save, as a fresh browser load does.
    if (!saved) throw new Error("Guest progress was not persisted");
    storage.set("dapcs:progress", saved);
    await useProgress.persist.rehydrate();
    expect(useProgress.getState().xp).toBe(10);
    expect(useProgress.getState().read["sql:select"]).toBe(true);
  });
  it("preserves earned guest XP on sign-in", () => {
    useProgress.getState().awardXp(15, "quiz");
    useProgress.getState().setSignedIn(true);
    expect(useProgress.getState().xp).toBe(15);
  });
  it("saves completed guest quiz results locally", () => {
    useProgress.getState().saveQuiz({ topicId: "sql", score: 5, total: 5, at: 123 });
    const saved = JSON.parse(storage.get("dapcs:progress") ?? "{}");
    expect(saved.state.scores).toEqual([{ topicId: "sql", score: 5, total: 5, at: 123 }]);
  });
});