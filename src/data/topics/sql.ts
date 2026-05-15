import type { Topic } from "@/lib/types";

export const sqlTopic: Topic = {
  id: "sql",
  title: "SQL",
  short: "Structured Query Language",
  description: "Query, filter, join and aggregate data from relational databases.",
  icon: "Database",
  difficulty: "beginner",
  estMinutes: 90,
  color: "from-blue-500 to-indigo-600",
  useCases: [
    "Pulling daily sales reports from a transactional DB",
    "Building cohort retention queries for product analytics",
    "Joining marketing spend with conversion events to compute ROAS",
  ],
  tabs: [
    {
      id: "basics",
      label: "Basics",
      sections: [
        {
          id: "select",
          title: "SELECT",
          type: "code",
          body: "Retrieve specific columns from a table.",
          language: "sql",
          code: `SELECT first_name, last_name, email\nFROM customers;`,
        },
        {
          id: "distinct",
          title: "DISTINCT",
          type: "code",
          body: "Return only unique values.",
          language: "sql",
          code: `SELECT DISTINCT country FROM customers;`,
        },
        {
          id: "where",
          title: "WHERE",
          type: "code",
          body: "Filter rows based on a condition.",
          language: "sql",
          code: `SELECT * FROM orders\nWHERE status = 'shipped'\n  AND total > 100;`,
        },
        {
          id: "order",
          title: "ORDER BY & LIMIT",
          type: "code",
          language: "sql",
          code: `SELECT product_id, SUM(quantity) AS units\nFROM order_items\nGROUP BY product_id\nORDER BY units DESC\nLIMIT 10;`,
        },
      ],
    },
    {
      id: "functions",
      label: "Filtering & Aggregation",
      sections: [
        {
          id: "like-in-between",
          title: "LIKE / IN / BETWEEN / NULL",
          type: "code",
          language: "sql",
          code: `SELECT * FROM customers\nWHERE email LIKE '%@gmail.com'\n  AND country IN ('US','CA','UK')\n  AND created_at BETWEEN '2024-01-01' AND '2024-12-31'\n  AND deleted_at IS NULL;`,
        },
        {
          id: "groupby",
          title: "GROUP BY + HAVING",
          type: "code",
          language: "sql",
          code: `SELECT country, COUNT(*) AS customers, AVG(lifetime_value) AS avg_ltv\nFROM customers\nGROUP BY country\nHAVING COUNT(*) > 50\nORDER BY avg_ltv DESC;`,
        },
        {
          id: "agg-table",
          title: "Aggregate functions",
          type: "table",
          headers: ["Function", "Description"],
          rows: [
            ["COUNT(*)", "Number of rows"],
            ["COUNT(DISTINCT col)", "Unique non-null values"],
            ["SUM(col)", "Total"],
            ["AVG(col)", "Mean"],
            ["MIN / MAX", "Smallest / largest"],
            ["STDDEV / VARIANCE", "Spread"],
          ],
        },
      ],
    },
    {
      id: "examples",
      label: "JOINs",
      sections: [
        {
          id: "join-types",
          title: "Join types at a glance",
          type: "table",
          headers: ["Join", "Returns"],
          rows: [
            ["INNER JOIN", "Only matching rows from both tables"],
            ["LEFT JOIN", "All rows from left + matches from right (NULLs if none)"],
            ["RIGHT JOIN", "All rows from right + matches from left"],
            ["FULL OUTER JOIN", "All rows from both sides"],
            ["CROSS JOIN", "Cartesian product"],
            ["SELF JOIN", "A table joined to itself with aliases"],
          ],
        },
        {
          id: "join-example",
          title: "INNER vs LEFT JOIN",
          type: "code",
          language: "sql",
          code: `-- Customers with at least one order\nSELECT c.id, c.name, COUNT(o.id) AS orders\nFROM customers c\nINNER JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name;\n\n-- All customers, including those with 0 orders\nSELECT c.id, c.name, COUNT(o.id) AS orders\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name;`,
        },
        {
          id: "self-join",
          title: "SELF JOIN — manager hierarchy",
          type: "code",
          language: "sql",
          code: `SELECT e.name AS employee, m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON m.id = e.manager_id;`,
        },
      ],
    },
    {
      id: "shortcuts",
      label: "Window Functions",
      sections: [
        {
          id: "window-intro",
          title: "Why window functions?",
          type: "concept",
          body: "Window functions compute a value for each row using a related set of rows, without collapsing the result set like GROUP BY does. Perfect for rankings, running totals, moving averages and period-over-period comparisons.",
        },
        {
          id: "row-number",
          title: "ROW_NUMBER / RANK / DENSE_RANK",
          type: "code",
          language: "sql",
          code: `SELECT\n  customer_id,\n  order_date,\n  total,\n  ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date) AS order_seq,\n  RANK()       OVER (ORDER BY total DESC)                          AS overall_rank,\n  DENSE_RANK() OVER (ORDER BY total DESC)                          AS dense_rank\nFROM orders;`,
        },
        {
          id: "lead-lag",
          title: "LEAD / LAG — period over period",
          type: "code",
          language: "sql",
          code: `SELECT\n  month,\n  revenue,\n  LAG(revenue) OVER (ORDER BY month)        AS prev_month,\n  revenue - LAG(revenue) OVER (ORDER BY month) AS mom_change\nFROM monthly_revenue;`,
        },
        {
          id: "running-total",
          title: "Running total",
          type: "code",
          language: "sql",
          code: `SELECT\n  order_date,\n  daily_revenue,\n  SUM(daily_revenue) OVER (ORDER BY order_date\n    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total\nFROM daily_sales;`,
        },
      ],
    },
    {
      id: "practice",
      label: "Advanced",
      sections: [
        {
          id: "cte",
          title: "Common Table Expressions (CTEs)",
          type: "code",
          language: "sql",
          code: `WITH top_customers AS (\n  SELECT customer_id, SUM(total) AS spend\n  FROM orders\n  GROUP BY customer_id\n  HAVING SUM(total) > 1000\n)\nSELECT c.name, t.spend\nFROM top_customers t\nJOIN customers c ON c.id = t.customer_id\nORDER BY t.spend DESC;`,
        },
        {
          id: "case-when",
          title: "CASE WHEN — bucketing",
          type: "code",
          language: "sql",
          code: `SELECT\n  customer_id,\n  total,\n  CASE\n    WHEN total < 50  THEN 'small'\n    WHEN total < 200 THEN 'medium'\n    ELSE 'large'\n  END AS bucket\nFROM orders;`,
        },
        {
          id: "subquery",
          title: "Subqueries",
          type: "code",
          language: "sql",
          code: `-- Customers who spent above the global average\nSELECT name FROM customers\nWHERE id IN (\n  SELECT customer_id FROM orders\n  GROUP BY customer_id\n  HAVING SUM(total) > (SELECT AVG(total) FROM orders)\n);`,
        },
        {
          id: "optimization",
          title: "Optimization quick wins",
          type: "callout",
          variant: "tip",
          body: "Index columns used in WHERE/JOIN/ORDER BY. Select only the columns you need. Avoid SELECT *. Use EXISTS instead of IN for large subqueries. EXPLAIN ANALYZE every slow query.",
        },
      ],
    },
  ],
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
