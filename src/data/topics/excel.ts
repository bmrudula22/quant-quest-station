import { excelTabs } from "./excel-tabs";
import type { Topic } from "@/lib/types";

export const excelTopic: Topic = {
  id: "excel",
  title: "Excel",
  short: "Spreadsheet mastery",
  description: "Formulas, lookups, pivots and dashboards — the universal data analyst tool.",
  icon: "FileSpreadsheet",
  difficulty: "beginner",
  estMinutes: 130,
  color: "from-green-500 to-emerald-600",
  useCases: [
    "Building a monthly KPI dashboard for finance",
    "Cleaning sales exports with TEXT and DATE functions",
    "Joining two tables with VLOOKUP or XLOOKUP",
  ],
  tabs: excelTabs,
  interview: [
    {
      id: "x1",
      question: "What is the difference between VLOOKUP and XLOOKUP?",
      answer: "VLOOKUP only looks right of the key column and requires a column index. XLOOKUP can look in any direction, returns arrays, supports an if-not-found argument and exact match by default.",
      difficulty: "beginner",
    },
    {
      id: "x2",
      question: "When would you use INDEX/MATCH over VLOOKUP?",
      answer: "When you need to look up to the left of the key column, when columns may be inserted/moved, or for slightly better performance on very large tables.",
      difficulty: "intermediate",
    },
    {
      id: "x3",
      question: "Explain absolute vs relative references.",
      answer: "Relative (A1) shifts when copied. Absolute ($A$1) stays fixed. Mixed locks one dimension (e.g. $A1 keeps the column).",
      difficulty: "beginner",
    },
    {
      id: "x4",
      question: "How do PivotTables work under the hood?",
      answer: "They aggregate a source range/Table by chosen Row/Column dimensions and a Values aggregation (Sum, Count, Avg…). Excel builds an in-memory cache so re-pivoting is fast.",
      difficulty: "intermediate",
    },
    {
      id: "x5",
      question: "How would you build an interactive dashboard?",
      answer: "Format source as Table, build PivotTables on a hidden sheet, create PivotCharts/KPI cards on a clean dashboard sheet, and link Slicers across pivots via Report Connections.",
      difficulty: "intermediate",
    },
  ],
};
