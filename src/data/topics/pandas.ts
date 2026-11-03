import type { Topic } from "@/lib/types";
import { pandasTabs } from "./pandas-tabs";

export const pandasTopic: Topic = {
  id: "pandas",
  title: "Pandas",
  short: "DataFrames in Python",
  description: "The de-facto Python library for loading, cleaning, transforming and analyzing tabular data.",
  icon: "Table",
  difficulty: "intermediate",
  estMinutes: 160,
  color: "from-emerald-500 to-teal-600",
  useCases: [
    "Cleaning a 5M-row sales export and producing a monthly summary",
    "Joining customer + transaction tables for cohort analysis",
    "Computing rolling 7-day averages on a time series",
  ],
  tabs: pandasTabs,
  interview: [
    {
      id: "pd1",
      question: "Difference between merge() and concat()?",
      answer: "merge() does SQL-style joins on keys; concat() stacks DataFrames vertically or horizontally without matching keys.",
      difficulty: "beginner",
    },
    {
      id: "pd2",
      question: "How do you handle missing data in pandas?",
      answer: "Detect with isna(); drop with dropna(); fill with fillna(value/mean/median/ffill/bfill); or interpolate. Decision depends on column meaning and downstream model.",
      difficulty: "beginner",
    },
    {
      id: "pd3",
      question: "Explain the difference between .loc and .iloc.",
      answer: ".loc selects by label (row name, column name). .iloc selects by integer position (0-based). .loc[ranges] is inclusive on both ends; .iloc is half-open like Python slices.",
      difficulty: "intermediate",
    },
    {
      id: "pd4",
      question: "What does groupby().agg() return?",
      answer: "A DataFrame indexed by the groupby keys with aggregated values. Pass a dict or named tuple syntax to apply different aggregations per column.",
      difficulty: "intermediate",
    },
    {
      id: "pd5",
      question: "Why is iterrows() considered slow?",
      answer: "It returns Python objects per row, defeating pandas' vectorised C implementation. Prefer column-wise ops, .apply, or numpy operations.",
      difficulty: "advanced",
    },
  ],
};
