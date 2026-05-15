import type { Topic } from "@/lib/types";

export const pandasTopic: Topic = {
  id: "pandas",
  title: "Pandas",
  short: "DataFrames in Python",
  description: "The de-facto Python library for loading, cleaning, transforming and analyzing tabular data.",
  icon: "Table",
  difficulty: "intermediate",
  estMinutes: 100,
  color: "from-emerald-500 to-teal-600",
  useCases: [
    "Cleaning a 5M-row sales export and producing a monthly summary",
    "Joining customer + transaction tables for cohort analysis",
    "Computing rolling 7-day averages on a time series",
  ],
  tabs: [
    {
      id: "basics",
      label: "Importing Data",
      sections: [
        {
          id: "imports",
          title: "Read different formats",
          type: "code",
          language: "python",
          code: `import pandas as pd\n\ndf = pd.read_csv("orders.csv")\nxl = pd.read_excel("budget.xlsx", sheet_name="2024")\njs = pd.read_json("events.json")\nsq = pd.read_sql("SELECT * FROM users", con=engine)`,
        },
        {
          id: "explore",
          title: "Quick exploration",
          type: "code",
          language: "python",
          code: `df.head()         # first 5 rows\ndf.tail(10)       # last 10\ndf.shape          # (rows, cols)\ndf.info()         # dtypes & nulls\ndf.describe()     # summary stats\ndf["country"].value_counts()`,
        },
      ],
    },
    {
      id: "functions",
      label: "Cleaning",
      sections: [
        {
          id: "missing",
          title: "Handle missing values",
          type: "code",
          language: "python",
          code: `df.isna().sum()                 # count NaNs per column\ndf = df.dropna(subset=["email"]) # drop rows missing email\ndf["age"] = df["age"].fillna(df["age"].median())`,
        },
        {
          id: "dups",
          title: "Duplicates & types",
          type: "code",
          language: "python",
          code: `df = df.drop_duplicates(subset=["order_id"])\ndf["order_date"] = pd.to_datetime(df["order_date"])\ndf["total"] = df["total"].astype(float)`,
        },
        {
          id: "rename",
          title: "Rename & reorder",
          type: "code",
          language: "python",
          code: `df = df.rename(columns={"cust_id": "customer_id"})\ndf = df[["customer_id", "order_date", "total"]]`,
        },
      ],
    },
    {
      id: "examples",
      label: "Transform",
      sections: [
        {
          id: "apply",
          title: "apply / map / lambda",
          type: "code",
          language: "python",
          code: `df["total_with_tax"] = df["total"].apply(lambda x: round(x * 1.2, 2))\n\ndef bucket(t):\n    if t < 50:  return "small"\n    if t < 200: return "medium"\n    return "large"\n\ndf["bucket"] = df["total"].map(bucket)`,
        },
        {
          id: "merge",
          title: "merge / concat",
          type: "code",
          language: "python",
          code: `# SQL-style join\norders_full = orders.merge(customers, on="customer_id", how="left")\n\n# Stack two DataFrames vertically\nall_orders = pd.concat([q1, q2], ignore_index=True)`,
        },
        {
          id: "pivot",
          title: "pivot_table",
          type: "code",
          language: "python",
          code: `report = df.pivot_table(\n    index="country",\n    columns="month",\n    values="total",\n    aggfunc="sum",\n    fill_value=0,\n)`,
        },
      ],
    },
    {
      id: "shortcuts",
      label: "Analyze",
      sections: [
        {
          id: "groupby",
          title: "groupby + agg",
          type: "code",
          language: "python",
          code: `summary = (df\n    .groupby("country")\n    .agg(orders=("order_id", "count"),\n         revenue=("total", "sum"),\n         avg_order=("total", "mean"))\n    .sort_values("revenue", ascending=False))`,
        },
        {
          id: "filter",
          title: "Filter & sort",
          type: "code",
          language: "python",
          code: `top = (df[df["status"] == "paid"]\n    .sort_values("total", ascending=False)\n    .head(20))\n\nactive_us = df.query("country == 'US' and total > 100")`,
        },
        {
          id: "loc-iloc",
          title: ".loc vs .iloc",
          type: "table",
          headers: ["Selector", "Use"],
          rows: [
            [".loc[row_label, col_label]", "Label-based selection"],
            [".iloc[row_pos, col_pos]", "Integer-position selection"],
            ["df.at / df.iat", "Single cell, faster"],
          ],
        },
      ],
    },
    {
      id: "practice",
      label: "Time Series",
      sections: [
        {
          id: "datetime",
          title: "Datetime conversion",
          type: "code",
          language: "python",
          code: `df["order_date"] = pd.to_datetime(df["order_date"])\ndf = df.set_index("order_date")\ndf["month"] = df.index.month`,
        },
        {
          id: "resample",
          title: "Resample & rolling",
          type: "code",
          language: "python",
          code: `daily   = df["total"].resample("D").sum()\nmonthly = df["total"].resample("M").sum()\nrolling7 = daily.rolling(window=7).mean()`,
        },
        {
          id: "tip",
          title: "Performance tip",
          type: "callout",
          variant: "tip",
          body: "Vectorise. Avoid iterrows() — use column-wise operations or .apply on Series. For very large data, reach for Polars or DuckDB.",
        },
      ],
    },
  ],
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
