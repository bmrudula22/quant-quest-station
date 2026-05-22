export interface AssistantEntry {
  keywords: string[];
  answer: string;
  links?: { label: string; to: string }[];
}

export const suggestedPrompts = [
  "How do SQL JOINs work?",
  "Explain pandas groupby",
  "VLOOKUP vs INDEX/MATCH",
  "What is a CTE?",
  "Python list comprehension",
  "How to handle null values?",
];

export const assistantKB: AssistantEntry[] = [
  {
    keywords: ["join", "joins", "inner", "left join", "right join", "outer"],
    answer:
      "SQL JOINs combine rows from two tables based on a related column.\n\n• **INNER JOIN** — only matching rows from both tables\n• **LEFT JOIN** — all rows from the left, matched rows from the right (NULLs otherwise)\n• **RIGHT JOIN** — opposite of LEFT\n• **FULL OUTER JOIN** — every row from both, NULLs where no match\n\nRule of thumb: use INNER for intersections, LEFT to keep your primary table intact.",
    links: [{ label: "SQL cheat sheet →", to: "/cheatsheets/sql" }],
  },
  {
    keywords: ["cte", "common table expression", "with clause"],
    answer:
      "A CTE (Common Table Expression) is a named temporary result set you define with `WITH`. It improves readability for complex queries and supports recursion.\n\n```sql\nWITH sales_2024 AS (\n  SELECT * FROM sales WHERE year = 2024\n)\nSELECT region, SUM(amount) FROM sales_2024 GROUP BY region;\n```",
    links: [{ label: "SQL cheat sheet →", to: "/cheatsheets/sql" }],
  },
  {
    keywords: ["groupby", "group by", "aggregate", "pandas group"],
    answer:
      "`df.groupby('col')` splits the DataFrame into groups, applies a function, and combines results.\n\n```python\ndf.groupby('region')['sales'].sum()\ndf.groupby(['region', 'product']).agg({'sales': 'sum', 'units': 'mean'})\n```\n\nUse `.agg()` for multiple aggregations and `.transform()` to broadcast back to the original shape.",
    links: [{ label: "Pandas cheat sheet →", to: "/cheatsheets/pandas" }],
  },
  {
    keywords: ["vlookup", "index match", "xlookup"],
    answer:
      "**VLOOKUP** searches the first column of a range and returns a value from another column to the right.\n`=VLOOKUP(lookup, table, col_index, FALSE)`\n\n**INDEX/MATCH** is more flexible — it works in both directions and is more performant on large sheets.\n`=INDEX(return_range, MATCH(lookup, lookup_range, 0))`\n\n**XLOOKUP** (modern Excel) replaces both:\n`=XLOOKUP(lookup, lookup_array, return_array, \"not found\")`",
    links: [{ label: "Excel cheat sheet →", to: "/cheatsheets/excel" }],
  },
  {
    keywords: ["list comprehension", "list comp"],
    answer:
      "Pythonic one-liner to build a list:\n\n```python\nsquares = [x**2 for x in range(10)]\nevens = [x for x in nums if x % 2 == 0]\npairs = [(a, b) for a in xs for b in ys]\n```\n\nReadable and faster than equivalent `for` loops. Also works for dicts (`{k: v for ...}`) and sets.",
    links: [{ label: "Python cheat sheet →", to: "/cheatsheets/python" }],
  },
  {
    keywords: ["null", "nan", "missing", "na", "fillna"],
    answer:
      "Handling missing values in pandas:\n\n```python\ndf.isna().sum()              # count nulls per column\ndf.dropna()                  # drop rows with any null\ndf.fillna(0)                 # replace with constant\ndf['col'].fillna(df['col'].mean())  # impute with mean\n```\n\nIn SQL use `IS NULL` / `COALESCE(col, default)`. In Excel: `IFERROR(formula, default)`.",
  },
  {
    keywords: ["pivot", "pivot table", "crosstab"],
    answer:
      "**Pandas**: `pd.pivot_table(df, index='region', columns='month', values='sales', aggfunc='sum')`\n\n**SQL**: use `CASE WHEN` for manual pivoting, or `PIVOT` in dialects that support it.\n\n**Excel**: Insert → PivotTable, drag fields into Rows / Columns / Values.",
  },
  {
    keywords: ["merge", "concat", "union", "join pandas"],
    answer:
      "Combining DataFrames in pandas:\n\n• `pd.concat([df1, df2])` — stack vertically\n• `pd.concat([df1, df2], axis=1)` — side-by-side\n• `df1.merge(df2, on='key', how='left')` — SQL-style join\n\nIn SQL the equivalent of concat is `UNION ALL` (or `UNION` to dedupe).",
  },
  {
    keywords: ["window", "rank", "row_number", "partition", "over"],
    answer:
      "SQL **window functions** compute across rows related to the current row without collapsing them.\n\n```sql\nSELECT name, dept, salary,\n  RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk\nFROM employees;\n```\n\nCommon: `ROW_NUMBER`, `RANK`, `DENSE_RANK`, `LAG`, `LEAD`, `SUM() OVER`.",
    links: [{ label: "SQL cheat sheet →", to: "/cheatsheets/sql" }],
  },
  {
    keywords: ["lambda", "anonymous function"],
    answer:
      "`lambda` is a one-line anonymous function in Python.\n\n```python\nsquare = lambda x: x ** 2\nsorted(users, key=lambda u: u['age'])\ndf['col'].apply(lambda x: x.strip().lower())\n```",
  },
  {
    keywords: ["regex", "regular expression"],
    answer:
      "Quick regex cheatsheet:\n• `\\d` digit, `\\w` word char, `\\s` whitespace\n• `+` 1+, `*` 0+, `?` 0 or 1\n• `^` start, `$` end\n• `[abc]` any of, `[^abc]` none of\n• `(...)` capture group\n\nIn pandas: `df['col'].str.extract(r'(\\d+)')`. In SQL: `REGEXP_LIKE` / `~`.",
  },
  {
    keywords: ["quant", "quantitative", "finance"],
    answer:
      "Quant modules (Probability, Options, Time Series, Portfolio Theory, Python for Quant) are on the V2 roadmap. They appear as teaser cards on the Cheat Sheets page — tap **Notify me** to bookmark them.\n\nFor now, the core analyst stack (SQL, Python, Pandas, Excel) gives you the foundation any quant role expects.",
  },
  {
    keywords: ["numpy", "ndarray", "np.array", "array"],
    answer:
      "NumPy is the foundation under pandas and scikit-learn. Core ideas:\n\n• `np.array([1,2,3])` — fixed-dtype ndarray, ~50× faster than Python lists\n• `.shape / .ndim / .dtype` — describe the array\n• `arr[arr > 0]` — boolean indexing\n• `arr.mean(axis=0)` — aggregate along an axis\n• `a @ b` — matrix multiplication\n\nLearn broadcasting and axis arguments and your pandas code gets dramatically faster.",
    links: [{ label: "NumPy cheat sheet →", to: "/cheatsheets/numpy" }],
  },
  {
    keywords: ["broadcast", "broadcasting"],
    answer:
      "Broadcasting lets NumPy combine arrays of different shapes without writing loops. Rules: compare shapes from the right; dimensions are compatible if equal or one of them is 1; missing leading dims are treated as 1.\n\n```python\nprices = np.array([[10, 20, 30], [40, 50, 60]])  # (2, 3)\ntax    = np.array([1.05, 1.10, 1.20])            # (3,)\nprices * tax  # tax is virtually stretched to (2, 3)\n```",
    links: [{ label: "NumPy cheat sheet →", to: "/cheatsheets/numpy" }],
  },
  {
    keywords: ["matplotlib", "plt", "plot chart", "pyplot"],
    answer:
      "Matplotlib is the foundational plotting library. Convention: `import matplotlib.pyplot as plt`.\n\n```python\nplt.plot(x, y)      # line\nplt.bar(cats, vals) # bar\nplt.scatter(x, y)   # scatter\nplt.hist(values, bins=30)\nfig, axes = plt.subplots(1, 2)  # multi-panel\n```\n\nUse it when you need pixel-level control or static deliverables.",
    links: [{ label: "Visualization cheat sheet →", to: "/cheatsheets/viz" }],
  },
  {
    keywords: ["seaborn", "sns", "pairplot", "heatmap"],
    answer:
      "Seaborn is a high-level wrapper over Matplotlib with statistical defaults and pandas-first API.\n\n```python\nsns.heatmap(df.corr(), annot=True, cmap='coolwarm')\nsns.pairplot(df, hue='species')\nsns.boxplot(data=df, x='day', y='total_bill')\n```\n\nGo-to for fast EDA: `describe()` → `pairplot` → `heatmap(corr)` → `boxplot`.",
    links: [{ label: "Visualization cheat sheet →", to: "/cheatsheets/viz" }],
  },
  {
    keywords: ["chart", "which chart", "visualization", "viz", "plotly"],
    answer:
      "Pick the chart from the question, not the data:\n\n• **Comparison across categories** → bar\n• **Trend over time** → line\n• **Distribution of one variable** → histogram or box\n• **Relationship between two variables** → scatter\n• **Composition (part of whole)** → stacked bar (or pie if ≤ 5)\n• **Correlation across many vars** → heatmap or pair plot\n\nPlotly = interactive dashboards. Matplotlib/Seaborn = static deliverables.",
    links: [{ label: "Visualization cheat sheet →", to: "/cheatsheets/viz" }],
  },
  {
    keywords: ["how", "use", "app", "navigate", "start", "begin"],
    answer:
      "Welcome! Here's the fast tour:\n\n1. **Cheat Sheets** — pick a topic, read sections, mark them done\n2. **Quiz** — 10 MCQs per topic with instant feedback\n3. **Interview** — common Q&As to drill\n4. **⌘K** — global search across everything\n5. **Progress** — XP, streak, badges\n\nProgress is saved locally — no login needed.",
    links: [
      { label: "Browse cheat sheets →", to: "/cheatsheets" },
      { label: "View progress →", to: "/progress" },
    ],
  },
  {
    keywords: ["xp", "level", "streak", "badge", "points"],
    answer:
      "**XP rewards:**\n• +10 per section read\n• +50 per topic completed\n• +5 per correct quiz answer\n• +20 daily streak bonus\n\nLevels follow `floor(sqrt(XP/100)) + 1`. Badges unlock as you hit milestones — check your **Progress** page.",
    links: [{ label: "Progress →", to: "/progress" }],
  },
];

export function matchAssistant(query: string): AssistantEntry | null {
  const q = query.toLowerCase().trim();
  if (!q) return null;
  let best: { entry: AssistantEntry; score: number } | null = null;
  for (const entry of assistantKB) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (q.includes(kw)) score += kw.length;
    }
    if (score > 0 && (!best || score > best.score)) best = { entry, score };
  }
  return best?.entry ?? null;
}
