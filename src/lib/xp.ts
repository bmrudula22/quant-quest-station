export const XP_PER_SECTION = 10;
export const XP_PER_TOPIC_COMPLETE = 50;
export const XP_PER_QUIZ_CORRECT = 15;
export const XP_PER_QUIZ_RETRY_CORRECT = 5;
export const XP_DAILY_STREAK_BONUS = 20;
export const XP_MARK_KNOWN = 10;

export function levelFromXp(xp: number): number {
  return Math.floor(Math.sqrt(xp / 100)) + 1;
}

export function xpForLevel(level: number): number {
  return Math.pow(level - 1, 2) * 100;
}

export function levelProgress(xp: number) {
  const level = levelFromXp(xp);
  const curr = xpForLevel(level);
  const next = xpForLevel(level + 1);
  const into = xp - curr;
  const span = next - curr;
  return {
    level,
    xp,
    intoLevel: into,
    spanLevel: span,
    pct: Math.min(100, Math.round((into / span) * 100)),
    toNext: next - xp,
  };
}
