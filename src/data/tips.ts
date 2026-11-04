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
  "Use a time-based train/test split for time series — random shuffling can leak future information.",
  "Shift your signal before calculating returns so a backtest never trades on information it did not yet have.",
  "Include transaction costs and slippage in a backtest; small per-trade costs compound quickly.",
  "Compare a strategy with a simple baseline, such as buy-and-hold, before judging its performance.",
  "Annualise volatility using the square root of the number of periods per year.",
  "Use log returns when you need to add returns across time periods.",
  "Check whether your price series includes dividends and splits before calculating returns.",
  "Keep raw data immutable and write cleaned or transformed data to a separate output.",
  "Parse dates explicitly and confirm the timezone before joining time-series data.",
  "Inspect duplicate keys before a merge; duplicates can silently multiply your rows.",
  "Use merge(validate=...) in pandas to catch unexpected one-to-many or many-to-many joins.",
  "Set a random seed when you need reproducible sampling or model results.",
  "Scale features using training data only, then apply the same transformation to test data.",
  "Check residuals after fitting a model; a good-looking score can still hide a poor fit.",
  "Report confidence intervals alongside estimates to show their uncertainty.",
  "Use median and interquartile range when outliers make mean and standard deviation misleading.",
  "In SQL, use IS NULL rather than = NULL to check for missing values.",
  "Use a window function when you need row-level results alongside group-level calculations.",
  "Use ORDER BY inside a window definition when calculating a running total or rank.",
  "Filter timestamps with a half-open interval — start inclusive, end exclusive — to avoid boundary duplicates.",
  "Label chart axes with units and time ranges so readers can interpret the values correctly.",
  "Use a zero baseline for bar charts when comparing magnitudes.",
  "Check category counts before charting; sparse groups can make comparisons misleading.",
  "Document assumptions next to your analysis so results remain understandable later.",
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
