import type { Section, TabContent } from "@/lib/types";

// Pocket-card helpers (same pattern as sql-tabs / python-tabs).
const py = String.raw;
const card = (id: string, title: string, body: string, code: string): Section => ({
  id,
  title,
  type: "code",
  language: "python",
  body,
  code: code.trim(),
});
const ref = (id: string, title: string, headers: string[], rows: string[][]): Section => ({
  id,
  title,
  type: "table",
  headers,
  rows,
});
const trap = (id: string, title: string, body: string): Section => ({
  id,
  title,
  type: "callout",
  variant: "warn",
  body,
});
const tip = (id: string, title: string, body: string): Section => ({
  id,
  title,
  type: "callout",
  variant: "tip",
  body,
});

export const pandasTabs: TabContent[] = [
  {
    id: "io",
    label: "File I/O & Inspection",
    sections: [
      card("pd-read-csv", "Read a CSV file", "Syntax: pd.read_csv(path, sep=',', usecols=[...], dtype={...}, parse_dates=[...], na_values=[...])", py`
import pandas as pd
from io import StringIO

csv = StringIO("""order_id|date|region|amount|status
1|2024-01-05|North|120.5|paid
2|2024-01-06|South|N/A|pending
3|2024-01-07|North|89.0|paid
""")
df = pd.read_csv(csv, sep="|", usecols=["order_id", "date", "region", "amount"],
                 dtype={"region": "category"}, parse_dates=["date"], na_values=["N/A"])
print(df)
print(df.dtypes)
`),
      ref("pd-read-ref", "read_csv parameters you must know", ["Parameter", "What it does", "Example"], [
        ["sep", "Delimiter", "sep='\\t'  ·  sep='|'"],
        ["header / names", "Header row / custom column names", "header=None, names=['a','b']"],
        ["usecols", "Load only some columns (saves memory)", "usecols=['id','amount']"],
        ["dtype", "Force column types", "dtype={'zip': str}"],
        ["parse_dates", "Convert to datetime on load", "parse_dates=['date']"],
        ["na_values", "Extra strings treated as NaN", "na_values=['N/A','-']"],
        ["skiprows / nrows", "Skip lines / read first N rows", "nrows=1000"],
        ["index_col", "Use a column as index", "index_col='order_id'"],
        ["encoding", "Fix UnicodeDecodeError", "encoding='latin-1'"],
        ["chunksize", "Iterate a huge file in pieces", "chunksize=100_000"],
      ]),
      ref("pd-formats-ref", "Other readers & writers", ["Format", "Read", "Write"], [
        ["Excel", "pd.read_excel('f.xlsx', sheet_name='2024')", "df.to_excel('f.xlsx', index=False)"],
        ["JSON", "pd.read_json('f.json', lines=True)", "df.to_json('f.json', orient='records')"],
        ["Parquet", "pd.read_parquet('f.parquet')", "df.to_parquet('f.parquet')"],
        ["SQL", "pd.read_sql('SELECT * FROM t', con)", "df.to_sql('t', con, if_exists='append')"],
        ["Clipboard", "pd.read_clipboard()", "df.to_clipboard()"],
        ["HTML tables", "pd.read_html(url)[0]", "df.to_html()"],
      ]),
      card("pd-chunks", "Read a large file in chunks", "Syntax: for chunk in pd.read_csv(path, chunksize=N): ...", py`
import pandas as pd
from io import StringIO

rows = "id,amount\n" + "\n".join(f"{i},{i*10}" for i in range(1, 11))
total = 0
for chunk in pd.read_csv(StringIO(rows), chunksize=4):
    total += chunk["amount"].sum()
    print("chunk rows:", len(chunk))
print("total:", total)
`),
      card("pd-create", "Create DataFrames & Series", "Syntax: pd.DataFrame(dict | list_of_dicts)  ·  pd.Series(values, index=...)", py`
import pandas as pd

df = pd.DataFrame({"name": ["Ana", "Ben", "Cy"], "sales": [250, 180, 320]})
records = pd.DataFrame([{"id": 1, "city": "Pune"}, {"id": 2, "city": "Delhi"}])
s = pd.Series([10, 20, 30], index=["a", "b", "c"], name="score")
print(df, records, s, sep="\n\n")
`),
      card("pd-inspect", "Inspect a DataFrame", "Syntax: head() tail() shape info() describe() dtypes columns nunique()", py`
import pandas as pd

df = pd.DataFrame({"region": ["N", "S", "N", "E", "S"], "amount": [120, 80, None, 200, 150]})
print(df.head(3))
print("shape:", df.shape)
df.info()
print(df.describe())
print(df.nunique())
print(df["region"].value_counts())
`),
      card("pd-memory", "Check & reduce memory", "Syntax: df.memory_usage(deep=True)  ·  astype('category')", py`
import pandas as pd

df = pd.DataFrame({"city": ["Pune", "Delhi", "Mumbai"] * 10000, "qty": range(30000)})
print("before KB:", df.memory_usage(deep=True).sum() // 1024)
df["city"] = df["city"].astype("category")
df["qty"] = pd.to_numeric(df["qty"], downcast="integer")
print("after KB:", df.memory_usage(deep=True).sum() // 1024)
`),
      card("pd-export", "Export without the extra index column", "Syntax: df.to_csv(path, index=False)", py`
import pandas as pd

df = pd.DataFrame({"a": [1, 2], "b": [3, 4]})
print(df.to_csv())             # index included
print(df.to_csv(index=False))  # clean output
`),
      trap("pd-unnamed", "Trap: 'Unnamed: 0' column", "Saving with to_csv() writes the index as a column. Re-reading it creates 'Unnamed: 0'. Always use index=False, or read back with index_col=0."),
      tip("pd-big-file", "Interview tip: a 10GB CSV doesn't fit in RAM", "Answer: use usecols to load only needed columns, set compact dtypes (category, int32), process with chunksize and aggregate per chunk, or switch to Parquet / DuckDB / Polars."),
    ],
  },
  {
    id: "select",
    label: "Selection & Filtering",
    sections: [
      card("pd-cols", "Select columns", "Syntax: df['col'] → Series  ·  df[['a','b']] → DataFrame", py`
import pandas as pd

df = pd.DataFrame({"name": ["Ana", "Ben"], "age": [28, 35], "city": ["Pune", "Goa"]})
print(type(df["name"]).__name__)
print(df[["name", "city"]])
print(df.select_dtypes(include="number"))
`),
      card("pd-loc-iloc", "loc vs iloc", "Syntax: df.loc[row_labels, col_labels]  ·  df.iloc[row_pos, col_pos]", py`
import pandas as pd

df = pd.DataFrame({"sales": [100, 200, 300, 400]}, index=["a", "b", "c", "d"])
print(df.loc["b":"c"])     # label slice: end INCLUDED
print(df.iloc[1:3])        # position slice: end EXCLUDED
print(df.loc["a", "sales"], df.iloc[0, 0])
print(df.at["d", "sales"], df.iat[3, 0])   # fast scalar access
`),
      ref("pd-loc-ref", "loc vs iloc reference", ["", "loc", "iloc"], [
        ["Selects by", "Labels / booleans", "Integer positions"],
        ["Slice end", "Inclusive", "Exclusive"],
        ["Boolean mask", "Yes", "Only with .values"],
        ["Assign values", "df.loc[mask, 'col'] = x", "df.iloc[0, 1] = x"],
      ]),
      card("pd-bool", "Boolean filtering", "Syntax: df[(cond1) & (cond2)]  ·  | for OR  ·  ~ for NOT", py`
import pandas as pd

df = pd.DataFrame({"region": ["N", "S", "N", "E"], "amount": [120, 80, 300, 50]})
print(df[(df["region"] == "N") & (df["amount"] > 100)])
print(df[(df["region"] == "S") | (df["amount"] < 60)])
print(df[~(df["region"] == "N")])
`),
      card("pd-isin", "isin, between, isna", "Syntax: s.isin([...])  ·  s.between(lo, hi)  ·  s.isna()", py`
import pandas as pd

df = pd.DataFrame({"city": ["Pune", "Goa", "Delhi", None], "age": [22, 41, 35, 29]})
print(df[df["city"].isin(["Pune", "Delhi"])])
print(df[df["age"].between(25, 40)])        # inclusive both ends
print(df[df["city"].isna()])
print(df[df["city"].str.contains("e", na=False)])
`),
      card("pd-query", "query() — readable filters", "Syntax: df.query('col > 10 and other == \"x\"')  ·  @var for Python variables", py`
import pandas as pd

df = pd.DataFrame({"region": ["N", "S", "N"], "amount": [120, 80, 300]})
min_amt = 100
print(df.query("region == 'N' and amount > @min_amt"))
`),
      card("pd-colmgmt", "Add, rename, drop, reorder columns", "Syntax: df['new'] = ...  ·  rename(columns={})  ·  drop(columns=[])  ·  assign()", py`
import pandas as pd

df = pd.DataFrame({"qty": [2, 5], "price": [10.0, 4.0], "tmp": [0, 0]})
df["revenue"] = df["qty"] * df["price"]
df = df.rename(columns={"qty": "units"}).drop(columns=["tmp"])
df = df.assign(tax=lambda d: d["revenue"] * 0.18)
df = df[["revenue", "units", "price", "tax"]]
df.columns = df.columns.str.upper()
print(df)
`),
      card("pd-index", "Index operations", "Syntax: set_index(col)  ·  reset_index(drop=True)  ·  sort_index()", py`
import pandas as pd

df = pd.DataFrame({"id": [3, 1, 2], "v": ["c", "a", "b"]})
df = df.set_index("id").sort_index()
print(df)
print(df.reset_index())
`),
      trap("pd-and", "Trap: 'and' / 'or' and missing parentheses", "Use & | ~, never and/or/not, and wrap each condition in parentheses: df[(df.a > 1) & (df.b < 5)]. Without them, operator precedence raises an error."),
      trap("pd-copy", "Trap: SettingWithCopyWarning", "df[df.x > 0]['y'] = 1 may modify a temporary copy. Use df.loc[df.x > 0, 'y'] = 1, or .copy() when you create a subset you plan to modify."),
      tip("pd-loc-tip", "Interview tip: loc vs iloc", "loc uses labels and includes the slice end; iloc uses integer positions and excludes it. Mention .at/.iat for fast single-value access."),
    ],
  },
  {
    id: "clean",
    label: "Cleaning & Types",
    sections: [
      card("pd-nulls", "Detect missing values", "Syntax: df.isna().sum()  ·  df.isna().mean() * 100", py`
import pandas as pd
import numpy as np

df = pd.DataFrame({"a": [1, np.nan, 3], "b": [None, "x", "y"], "c": [1, 2, 3]})
print(df.isna().sum())
print((df.isna().mean() * 100).round(1))
print(df[df.isna().any(axis=1)])
`),
      card("pd-fill", "Fill or drop missing values", "Syntax: fillna(value | dict)  ·  ffill()  ·  bfill()  ·  dropna(subset=, thresh=)  ·  interpolate()", py`
import pandas as pd
import numpy as np

df = pd.DataFrame({"city": ["Pune", None, "Goa"], "sales": [100, np.nan, 300], "temp": [20, np.nan, 24]})
print(df.fillna({"city": "Unknown", "sales": df["sales"].median()}))
print(df["temp"].ffill().tolist(), df["temp"].bfill().tolist(), df["temp"].interpolate().tolist())
print(df.dropna(subset=["sales"]))
print(df.dropna(thresh=2))   # keep rows with at least 2 non-null values
`),
      card("pd-group-fill", "Fill with group mean", "Syntax: df['col'].fillna(df.groupby('g')['col'].transform('mean'))", py`
import pandas as pd
import numpy as np

df = pd.DataFrame({"dept": ["A", "A", "B", "B"], "salary": [50, np.nan, 80, np.nan]})
df["salary"] = df["salary"].fillna(df.groupby("dept")["salary"].transform("mean"))
print(df)
`),
      card("pd-dupes", "Find & drop duplicates", "Syntax: duplicated(subset=, keep=)  ·  drop_duplicates(subset=, keep='first'|'last'|False)", py`
import pandas as pd

df = pd.DataFrame({"email": ["a@x.com", "b@x.com", "a@x.com"], "date": ["2024-01-01", "2024-01-02", "2024-02-01"]})
print(df.duplicated(subset=["email"]).sum(), "duplicate(s)")
latest = df.sort_values("date").drop_duplicates(subset=["email"], keep="last")
print(latest)
`),
      card("pd-types", "Convert types safely", "Syntax: astype()  ·  pd.to_numeric(errors='coerce')  ·  pd.to_datetime(format=, errors='coerce')", py`
import pandas as pd

df = pd.DataFrame({"price": ["10.5", "abc", "7"], "date": ["2024-01-05", "bad", "2024-03-01"], "flag": [1, 0, 1]})
df["price"] = pd.to_numeric(df["price"], errors="coerce")
df["date"] = pd.to_datetime(df["date"], format="%Y-%m-%d", errors="coerce")
df["flag"] = df["flag"].astype(bool)
print(df, df.dtypes, sep="\n")
`),
      card("pd-str", "String cleaning with .str", "Syntax: .str.strip() lower() upper() title() replace() split() contains() extract() len()", py`
import pandas as pd

s = pd.Series(["  Ana Rao ", "BEN kumar", "cy  das", None])
clean = s.str.strip().str.title().str.replace(r"\s+", " ", regex=True)
print(clean.tolist())
print(clean.str.split(" ", expand=True))
print(pd.Series(["INV-001", "INV-042"]).str.extract(r"INV-(\d+)")[0].astype(int).tolist())
print(clean.str.len().tolist(), clean.str.startswith("A").tolist())
`),
      card("pd-replace", "Replace & map values", "Syntax: replace({old: new})  ·  map(dict)  ·  clip(lower, upper)", py`
import pandas as pd

df = pd.DataFrame({"g": ["M", "F", "m", "f"], "score": [-5, 50, 120, 80]})
df["g"] = df["g"].str.upper().map({"M": "Male", "F": "Female"})
df["score"] = df["score"].clip(0, 100)
print(df.replace({"Male": "M"}))
`),
      ref("pd-dtype-ref", "Common dtypes", ["dtype", "Use for", "Tip"], [
        ["int64 / Int64", "Whole numbers", "Int64 (capital I) allows NaN"],
        ["float64", "Decimals, numbers with NaN", "Default when nulls exist"],
        ["object / string", "Text", "Use 'string' for cleaner text ops"],
        ["category", "Few repeated values", "Huge memory savings"],
        ["datetime64[ns]", "Dates & times", "Unlocks .dt accessor"],
        ["bool / boolean", "True/False", "'boolean' allows NA"],
      ]),
      trap("pd-nan-eq", "Trap: NaN == NaN is False", "Never filter with df[df.col == np.nan]. Use .isna() / .notna(). Also: int columns become float as soon as one NaN appears — use 'Int64' to keep integers."),
      tip("pd-clean-tip", "Interview tip: how do you handle missing data?", "First measure (isna().mean()), then decide: drop if few rows/irrelevant, fill with median/mode or group statistic, forward-fill for time series, or add an 'is_missing' flag column so the model can learn from missingness."),
    ],
  },
  {
    id: "transform",
    label: "Transforms & Logic",
    sections: [
      card("pd-where", "IF / CASE WHEN logic", "Syntax: np.where(cond, a, b)  ·  np.select([conds], [choices], default=)", py`
import pandas as pd
import numpy as np

df = pd.DataFrame({"amount": [50, 250, 900, 1500]})
df["big"] = np.where(df["amount"] > 500, "Yes", "No")
df["tier"] = np.select(
    [df["amount"] < 100, df["amount"] < 1000],
    ["Low", "Mid"], default="High")
print(df)
`),
      card("pd-apply", "apply vs map vs transform", "Syntax: s.map(func|dict)  ·  df.apply(func, axis=1)  ·  groupby().transform()", py`
import pandas as pd

df = pd.DataFrame({"first": ["ana", "ben"], "last": ["rao", "kumar"], "score": [70, 90]})
df["first"] = df["first"].map(str.title)
df["full"] = df.apply(lambda r: f"{r['first']} {r['last'].upper()}", axis=1)
df["pct_of_total"] = df["score"].transform(lambda s: s / s.sum())
print(df)
`),
      ref("pd-apply-ref", "Which one to use?", ["Method", "Works on", "Returns"], [
        ["Vectorized ops (+, *, .str, .dt)", "Whole column", "Fastest — use first"],
        ["Series.map(func/dict)", "Each value", "Same-length Series"],
        ["DataFrame.apply(axis=1)", "Each row", "Flexible but slow"],
        ["groupby().transform()", "Each group", "Same length as input"],
        ["groupby().agg()", "Each group", "One row per group"],
      ]),
      card("pd-bins", "Binning: cut vs qcut", "Syntax: pd.cut(s, bins=[...], labels=[...])  ·  pd.qcut(s, q=4, labels=[...])", py`
import pandas as pd

ages = pd.Series([18, 25, 33, 41, 57, 64, 72])
print(pd.cut(ages, bins=[0, 30, 50, 100], labels=["Young", "Middle", "Senior"]).tolist())
print(pd.qcut(ages, q=4, labels=["Q1", "Q2", "Q3", "Q4"]).tolist())
`),
      card("pd-sort", "Sort & top-N", "Syntax: sort_values(by=[...], ascending=[...])  ·  nlargest(n, col)  ·  nsmallest()", py`
import pandas as pd

df = pd.DataFrame({"region": ["N", "S", "N", "S"], "sales": [300, 150, 200, 400]})
print(df.sort_values(["region", "sales"], ascending=[True, False]))
print(df.nlargest(2, "sales"))
`),
      card("pd-rank", "Rank, cumulative & percentages", "Syntax: rank(method='dense', ascending=False)  ·  cumsum()  ·  value_counts(normalize=True)", py`
import pandas as pd

df = pd.DataFrame({"rep": ["A", "B", "C", "D"], "sales": [500, 300, 500, 200]})
df["rank"] = df["sales"].rank(method="dense", ascending=False).astype(int)
df["running_total"] = df["sales"].cumsum()
df["share_%"] = (df["sales"] / df["sales"].sum() * 100).round(1)
print(df)
print(df["sales"].value_counts(normalize=True))
`),
      card("pd-explode", "Explode list columns", "Syntax: df.explode('col')", py`
import pandas as pd

df = pd.DataFrame({"order": [1, 2], "items": [["pen", "book"], ["bag"]]})
print(df.explode("items"))
`),
      trap("pd-iterrows", "Trap: looping with iterrows()", "for i, row in df.iterrows() is 100x slower than vectorized code. Use column arithmetic, np.where, .str/.dt methods, or map before reaching for loops."),
      tip("pd-cutq", "Interview tip: cut vs qcut", "cut = fixed-width bins you define (age groups). qcut = equal-sized buckets by quantile (deciles of customers by spend)."),
    ],
  },
  {
    id: "groupby",
    label: "GroupBy & Reshaping",
    sections: [
      card("pd-gb", "Basic groupby", "Syntax: df.groupby('col')['val'].sum()  ·  as_index=False for a flat table", py`
import pandas as pd

df = pd.DataFrame({"region": ["N", "S", "N", "S", "E"], "sales": [100, 200, 150, 50, 300]})
print(df.groupby("region")["sales"].sum())
print(df.groupby("region", as_index=False)["sales"].mean())
print(df.groupby("region").size())
`),
      card("pd-named-agg", "Named aggregations", "Syntax: groupby(...).agg(new_name=('col', 'func'), ...)", py`
import pandas as pd

df = pd.DataFrame({"region": ["N", "S", "N", "S"], "rep": ["a", "b", "c", "b"], "sales": [100, 200, 150, 50]})
summary = df.groupby("region").agg(
    total=("sales", "sum"),
    avg=("sales", "mean"),
    orders=("sales", "count"),
    reps=("rep", "nunique"),
).reset_index()
print(summary)
`),
      ref("pd-agg-ref", "Aggregation functions", ["Function", "Meaning"], [
        ["sum / mean / median", "Totals & averages"],
        ["count / size", "Non-null count / all rows"],
        ["nunique", "Distinct values (COUNT DISTINCT)"],
        ["min / max / first / last", "Extremes / positional"],
        ["std / var", "Spread"],
        ["lambda s: ...", "Custom metric"],
      ]),
      card("pd-gb-transform", "transform & filter on groups", "Syntax: groupby().transform('sum')  ·  groupby().filter(lambda g: ...)", py`
import pandas as pd

df = pd.DataFrame({"dept": ["A", "A", "B", "C", "C", "C"], "sal": [50, 70, 90, 40, 60, 80]})
df["dept_avg"] = df.groupby("dept")["sal"].transform("mean")
df["above_avg"] = df["sal"] > df["dept_avg"]
df["rank_in_dept"] = df.groupby("dept")["sal"].rank(ascending=False)
print(df)
print(df.groupby("dept").filter(lambda g: len(g) >= 2))   # like SQL HAVING
`),
      card("pd-pivot", "Pivot tables", "Syntax: pd.pivot_table(df, index=, columns=, values=, aggfunc=, fill_value=0, margins=True)", py`
import pandas as pd

df = pd.DataFrame({"region": ["N", "N", "S", "S"], "quarter": ["Q1", "Q2", "Q1", "Q2"], "sales": [100, 150, 200, 250]})
print(pd.pivot_table(df, index="region", columns="quarter", values="sales",
                     aggfunc="sum", fill_value=0, margins=True))
`),
      card("pd-melt", "Wide → long (melt) and long → wide (pivot)", "Syntax: pd.melt(df, id_vars=, var_name=, value_name=)  ·  df.pivot(index=, columns=, values=)", py`
import pandas as pd

wide = pd.DataFrame({"store": ["A", "B"], "Jan": [10, 20], "Feb": [15, 25]})
long = wide.melt(id_vars="store", var_name="month", value_name="sales")
print(long)
print(long.pivot(index="store", columns="month", values="sales"))
`),
      card("pd-crosstab", "Crosstab & stack/unstack", "Syntax: pd.crosstab(a, b, normalize='index')  ·  unstack()", py`
import pandas as pd

df = pd.DataFrame({"gender": ["M", "F", "F", "M", "F"], "bought": ["Y", "Y", "N", "N", "Y"]})
print(pd.crosstab(df["gender"], df["bought"], margins=True))
print(pd.crosstab(df["gender"], df["bought"], normalize="index").round(2))
print(df.groupby(["gender", "bought"]).size().unstack(fill_value=0))
`),
      trap("pd-gb-index", "Trap: groupby returns the key as index", "The group column moves into the index. Use as_index=False or .reset_index() before merging or exporting."),
      tip("pd-agg-vs-tr", "Interview tip: agg vs transform vs filter", "agg collapses to one row per group; transform returns a value per original row (for 'compare to group average'); filter keeps or drops whole groups (like SQL HAVING)."),
    ],
  },
  {
    id: "merge",
    label: "Joins & Time Series",
    sections: [
      card("pd-merge", "Merge (SQL joins)", "Syntax: pd.merge(left, right, on=, how='inner'|'left'|'right'|'outer'|'cross', suffixes=)", py`
import pandas as pd

cust = pd.DataFrame({"cid": [1, 2, 3], "name": ["Ana", "Ben", "Cy"]})
orders = pd.DataFrame({"cid": [1, 1, 4], "amount": [100, 50, 70]})
print(pd.merge(cust, orders, on="cid", how="inner"))
print(pd.merge(cust, orders, on="cid", how="left"))
print(pd.merge(cust, orders, on="cid", how="outer", indicator=True))
`),
      card("pd-merge-keys", "Different key names & validation", "Syntax: left_on=, right_on=  ·  validate='one_to_many'", py`
import pandas as pd

emp = pd.DataFrame({"emp_id": [1, 2], "dept_id": [10, 20]})
dept = pd.DataFrame({"id": [10, 20], "dept": ["Sales", "IT"]})
out = emp.merge(dept, left_on="dept_id", right_on="id", how="left", validate="many_to_one").drop(columns="id")
print(out)
`),
      card("pd-anti", "Anti-join: find orphans", "Syntax: merge(..., how='left', indicator=True) then filter _merge == 'left_only'", py`
import pandas as pd

cust = pd.DataFrame({"cid": [1, 2, 3]})
orders = pd.DataFrame({"cid": [1, 3]})
m = cust.merge(orders, on="cid", how="left", indicator=True)
print(m[m["_merge"] == "left_only"])     # customers with no orders
print(cust[~cust["cid"].isin(orders["cid"])])
`),
      card("pd-concat", "Stack DataFrames (UNION)", "Syntax: pd.concat([df1, df2], axis=0, ignore_index=True)", py`
import pandas as pd

jan = pd.DataFrame({"id": [1, 2], "amt": [10, 20]})
feb = pd.DataFrame({"id": [3], "amt": [30]})
print(pd.concat([jan, feb], ignore_index=True))
print(pd.concat([jan, feb], keys=["jan", "feb"]))
`),
      ref("pd-join-ref", "SQL → Pandas", ["SQL", "Pandas"], [
        ["INNER JOIN", "merge(how='inner')"],
        ["LEFT JOIN", "merge(how='left')"],
        ["FULL OUTER JOIN", "merge(how='outer')"],
        ["CROSS JOIN", "merge(how='cross')"],
        ["UNION ALL", "pd.concat([a, b])"],
        ["UNION", "pd.concat([a, b]).drop_duplicates()"],
      ]),
      card("pd-dt", "Datetime parts with .dt", "Syntax: .dt.year .dt.month .dt.quarter .dt.day_name() .dt.to_period('M') .dt.strftime()", py`
import pandas as pd

df = pd.DataFrame({"date": pd.to_datetime(["2024-01-15", "2024-04-02", "2024-11-30"])})
df["year"] = df["date"].dt.year
df["quarter"] = df["date"].dt.quarter
df["weekday"] = df["date"].dt.day_name()
df["month"] = df["date"].dt.to_period("M")
df["label"] = df["date"].dt.strftime("%b %Y")
df["days_ago"] = (pd.Timestamp("2024-12-31") - df["date"]).dt.days
print(df)
`),
      card("pd-resample", "Resample to weekly / monthly", "Syntax: df.set_index('date').resample('W'|'MS'|'QS')['col'].sum()", py`
import pandas as pd

df = pd.DataFrame({"date": pd.date_range("2024-01-01", periods=60, freq="D"), "sales": range(60)})
print(df.set_index("date").resample("MS")["sales"].sum())
print(df.groupby(pd.Grouper(key="date", freq="W"))["sales"].sum().head(3))
`),
      card("pd-rolling", "Rolling, shift & pct_change", "Syntax: rolling(7).mean()  ·  shift(1)  ·  pct_change()  ·  expanding().sum()", py`
import pandas as pd

s = pd.DataFrame({"month": ["Jan", "Feb", "Mar", "Apr"], "rev": [100, 120, 90, 150]})
s["prev"] = s["rev"].shift(1)
s["mom_%"] = (s["rev"].pct_change() * 100).round(1)
s["roll_2"] = s["rev"].rolling(2).mean()
s["ytd"] = s["rev"].expanding().sum()
print(s)
`),
      trap("pd-explosion", "Trap: duplicate keys multiply rows", "If both tables have repeated keys, merge creates every combination (row explosion). Check df.duplicated('key').sum() first or use validate='one_to_many'."),
      tip("pd-mom-tip", "Interview tip: month-over-month growth", "Resample or group to monthly totals, then use .pct_change() (or (x - x.shift(1)) / x.shift(1)). For per-customer growth, combine with groupby('customer')['rev'].pct_change()."),
    ],
  },
];
