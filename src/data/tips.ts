export const dailyTips: string[] = [
  "Always profile your data with .info() and .describe() before transforming it.",
  "Name CTEs so the next analyst can read your query like a story.",
  "Avoid SELECT * in production queries — be intentional about columns.",
  "Convert ranges to Excel Tables to get structured references and auto-extending formulas.",
  "Vectorise pandas operations — iterrows() is almost always wrong.",
  "Always validate join cardinality with COUNT(*) before and after.",
  "When debugging a formula, use F9 in the formula bar to evaluate parts.",
  "Index your join keys. Then index your filter columns. Then measure.",
  "Prefer XLOOKUP over VLOOKUP — exact match by default and supports left lookups.",
  "When numbers don't add up, check for NULLs and trailing whitespace.",
];

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export const questionsOfTheDay: { q: string; a: string; difficulty: Difficulty }[] = [
  {
    q: "What's the difference between WHERE and HAVING?",
    a: "WHERE filters rows before aggregation; HAVING filters groups after aggregation. Aggregate functions can only appear in HAVING.",
    difficulty: "Beginner",
  },
  {
    q: "When should you use a LEFT JOIN instead of INNER JOIN?",
    a: "When you need every row from the left table even if there's no match on the right — e.g. all customers including those with zero orders.",
    difficulty: "Intermediate",
  },
  {
    q: "Why is XLOOKUP preferred over VLOOKUP?",
    a: "It supports lookups in any direction, returns ranges, exact match is the default, and it has a built-in 'if not found' argument.",
    difficulty: "Beginner",
  },
  {
    q: "What does df.groupby().agg() return?",
    a: "A DataFrame indexed by the groupby keys with aggregated values per group.",
    difficulty: "Intermediate",
  },
];

export function pickByDay<T>(arr: T[], offset = 0): T {
  const day = Math.floor(Date.now() / 86_400_000) + offset;
  return arr[day % arr.length];
}
