import type { Topic } from "@/lib/types";
import { sqlTabs } from "./sql-tabs";

export const sqlTopic: Topic = {
  id: "sql",
  title: "SQL",
  short: "Structured Query Language",
  description: "Query, filter, join and aggregate data from relational databases.",
  icon: "Database",
  difficulty: "beginner",
  estMinutes: 150,
  color: "from-blue-500 to-indigo-600",
  useCases: [
    "Pulling daily sales reports from a transactional DB",
    "Building cohort retention queries for product analytics",
    "Joining marketing spend with conversion events to compute ROAS",
  ],
  tabs: sqlTabs,
  interview: [
    {
      id: "q1",
      question: "What is the difference between WHERE and HAVING?",
      answer:
        "WHERE filters rows before aggregation; HAVING filters groups after aggregation. Aggregate functions like SUM/COUNT can only appear in HAVING, not WHERE.",
      difficulty: "beginner",
    },
    {
      id: "q2",
      question: "Explain INNER JOIN vs LEFT JOIN.",
      answer:
        "INNER JOIN returns only rows with matches in both tables. LEFT JOIN returns all rows from the left table and matching rows from the right (NULLs where no match exists).",
      difficulty: "beginner",
    },
    {
      id: "q3",
      question: "What's the difference between RANK, DENSE_RANK and ROW_NUMBER?",
      answer:
        "ROW_NUMBER assigns a unique sequential number. RANK leaves gaps after ties (1,2,2,4). DENSE_RANK does not leave gaps (1,2,2,3).",
      difficulty: "intermediate",
    },
    {
      id: "q4",
      question: "How would you find the second highest salary?",
      answer:
        "Use a window function: SELECT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) rk FROM employees) t WHERE rk = 2 LIMIT 1;",
      difficulty: "intermediate",
    },
    {
      id: "q5",
      question: "When would you use a CTE over a subquery?",
      answer:
        "CTEs improve readability for multi-step queries, allow reuse of intermediate results in the same statement, and support recursion. Subqueries are fine for one-off filtering.",
      difficulty: "intermediate",
    },
    {
      id: "q6",
      question: "How does indexing improve query performance, and what are the trade-offs?",
      answer:
        "Indexes provide a fast lookup structure (typically B-tree) so the engine avoids full scans. Trade-off: writes (INSERT/UPDATE/DELETE) become slower and indexes consume storage.",
      difficulty: "advanced",
    },
  ],
};
