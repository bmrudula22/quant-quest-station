import type { Section, TabContent } from "@/lib/types";

// Pocket-card helpers (same pattern as sql/python/pandas tabs).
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
const plain = (id: string, title: string, body: string): Section => ({ id, title, type: "concept", body });
const trap = (id: string, title: string, body: string): Section => ({ id, title, type: "callout", variant: "warn", body });
const tip = (id: string, title: string, body: string): Section => ({ id, title, type: "callout", variant: "tip", body });

export const numpyTabs: TabContent[] = [
  {
    id: "creation",
    label: "Arrays & Creation",
    sections: [
      plain("np-model", "In plain English: what is an array?", "Think of a NumPy array as a super-fast Excel grid where every cell holds the same kind of value (all whole numbers, or all decimals). Because every cell is the same type, the computer can do maths on a million cells at once instead of one at a time. Technically: an ndarray is a contiguous, fixed-dtype C buffer plus shape/stride metadata."),
      card("np-array", "np.array() — make an array from a list", "Syntax: np.array(list, dtype=None)", py`
import numpy as np
prices = np.array([120, 85, 240, 60])
grid = np.array([[1, 2, 3], [4, 5, 6]])
print(prices, prices.dtype)
print(grid)
print(np.array([1, 2, 3], dtype=float))
`),
      card("np-attrs", "Inspect: shape, ndim, size, dtype", "Syntax: a.shape  ·  a.ndim  ·  a.size  ·  a.dtype  ·  a.nbytes", py`
import numpy as np
a = np.array([[10, 20, 30], [40, 50, 60]])
print("shape:", a.shape)   # (rows, cols)
print("ndim :", a.ndim)
print("size :", a.size)
print("dtype:", a.dtype, "| bytes:", a.nbytes)
`),
      card("np-fill", "Ready-made grids: zeros, ones, full, eye", "Syntax: np.zeros(shape) · np.ones(shape) · np.full(shape, value) · np.eye(n)", py`
import numpy as np
print(np.zeros((2, 3)))
print(np.ones(4, dtype=int))
print(np.full((2, 2), 7))
print(np.eye(3))
`),
      card("np-seq", "Number sequences: arange vs linspace", "Syntax: np.arange(start, stop, step)  ·  np.linspace(start, stop, how_many)", py`
import numpy as np
print(np.arange(0, 10, 2))       # stop is NOT included
print(np.linspace(0, 1, 5))      # stop IS included, 5 points
`),
      card("np-rng", "Random numbers (modern Generator)", "Syntax: rng = np.random.default_rng(seed) → rng.integers / rng.normal / rng.choice", py`
import numpy as np
rng = np.random.default_rng(42)
print(rng.integers(1, 7, size=5))          # dice rolls
print(rng.normal(100, 15, size=3).round(1)) # IQ-like scores
print(rng.choice(["A", "B", "C"], size=4))
`),
      ref("np-dtypes", "Common dtypes", ["dtype", "Holds", "Plain English"], [
        ["int64", "Whole numbers", "Counts, IDs"],
        ["float64", "Decimals", "Prices, averages"],
        ["bool", "True / False", "Yes/No flags"],
        ["<U10", "Text up to 10 chars", "Short labels"],
        ["datetime64[D]", "Dates", "Order dates"],
      ]),
      trap("np-upcast", "Trap: one decimal changes everything", "np.array([1, 2, 3.5]) makes the WHOLE array float64. Mix a string in and everything becomes text — maths then fails."),
      tip("np-tip-list", "Interview tip: list vs array", "Lists hold boxed Python objects and loop in Python; arrays hold one dtype in contiguous memory and loop in C — typically 10–100× faster and far smaller in memory."),
    ],
  },
  {
    id: "indexing",
    label: "Indexing & Filtering",
    sections: [
      plain("np-idx-model", "In plain English", "Indexing is pointing at cells, like typing B3 in Excel. Slicing grabs a range like A1:C5. Boolean filtering is Excel's Filter button: keep only rows where a condition is true."),
      card("np-1d", "1D index & slice", "Syntax: a[i]  ·  a[start:stop:step]  ·  a[-1] = last", py`
import numpy as np
a = np.array([10, 20, 30, 40, 50])
print(a[0], a[-1])
print(a[1:4])
print(a[::2])
print(a[::-1])   # reversed
`),
      card("np-2d", "2D: [row, col]", "Syntax: m[row, col]  ·  m[:, col] = whole column  ·  m[row, :] = whole row", py`
import numpy as np
m = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
print(m[0, 2])     # row 0, col 2
print(m[:, 1])     # column 1
print(m[1, :])     # row 1
print(m[0:2, 1:])  # sub-grid
`),
      card("np-mask", "Boolean filtering", "Syntax: a[a > x]  ·  combine with & (and), | (or), ~ (not) — wrap each in ()", py`
import numpy as np
scores = np.array([78, 82, 91, 67, 88, 45])
print(scores >= 80)
print(scores[scores >= 80])
print(scores[(scores > 60) & (scores < 85)])
print("passed:", (scores >= 50).sum())
`),
      card("np-fancy", "Fancy indexing (pick by positions)", "Syntax: a[[i, j, k]] — always returns a copy", py`
import numpy as np
names = np.array(["Ada", "Bob", "Cat", "Dee"])
print(names[[0, 2, 3]])
`),
      card("np-view", "Views vs copies", "Syntax: slice → view (shares memory)  ·  .copy() → independent", py`
import numpy as np
a = np.array([1, 2, 3, 4, 5])
view = a[1:4]
view[0] = 99
print("original changed:", a)
b = a[1:4].copy()
b[0] = -1
print("original safe:", a)
`),
      card("np-assign", "Conditional update", "Syntax: a[mask] = value", py`
import numpy as np
temps = np.array([21, -999, 23, -999, 25])
temps[temps == -999] = 0   # replace sentinel values
print(temps)
`),
      trap("np-and", "Trap: and / or don't work", "(a > 1) and (a < 5) raises 'truth value is ambiguous'. Use & and |, and always wrap each condition in brackets."),
      tip("np-tip-view", "Interview tip", "Basic slices return views; fancy and boolean indexing return copies. np.shares_memory(a, b) tells you which one you have."),
    ],
  },
  {
    id: "reshape",
    label: "Reshape & Stack",
    sections: [
      plain("np-rs-model", "In plain English", "Reshaping is re-arranging the same 12 values into a 3×4 or 4×3 table. Transpose swaps rows and columns (Excel's Paste → Transpose). Stacking glues tables together like Excel's VSTACK / HSTACK."),
      card("np-reshape", "reshape (with -1 = work it out)", "Syntax: a.reshape(rows, cols)  ·  a.reshape(-1, cols)", py`
import numpy as np
a = np.arange(12)
print(a.reshape(3, 4))
print(a.reshape(-1, 6).shape)
`),
      card("np-flat", "Flatten: ravel vs flatten", "Syntax: a.ravel() (view if possible)  ·  a.flatten() (always copy)", py`
import numpy as np
m = np.array([[1, 2], [3, 4]])
print(m.ravel(), m.flatten())
`),
      card("np-T", "Transpose", "Syntax: a.T", py`
import numpy as np
m = np.array([[1, 2, 3], [4, 5, 6]])
print(m.T, m.T.shape)
`),
      card("np-axis-add", "Add / remove dimensions", "Syntax: a[:, np.newaxis]  ·  np.expand_dims(a, axis)  ·  np.squeeze(a)", py`
import numpy as np
a = np.array([1, 2, 3])
print(a[:, np.newaxis].shape)   # column vector (3, 1)
print(np.expand_dims(a, 0).shape)
print(np.squeeze(np.array([[[5]]])))
`),
      card("np-stack", "Stack & concatenate", "Syntax: np.vstack([a,b]) · np.hstack([a,b]) · np.concatenate([a,b], axis=0|1)", py`
import numpy as np
a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6]])
print(np.vstack([a, b]))
print(np.hstack([a, a]))
print(np.concatenate([a, a], axis=1))
`),
      card("np-split", "Split", "Syntax: np.split(a, n)  ·  np.array_split(a, n) (uneven OK)", py`
import numpy as np
print(np.array_split(np.arange(10), 3))
`),
      trap("np-reshape-size", "Trap: sizes must match", "12 values can't become 5×3. reshape raises 'cannot reshape array of size 12 into shape (5,3)'."),
      tip("np-tip-reshape", "Interview tip: why reshape is instant", "reshape usually only changes shape/stride metadata — no data moves. It must copy only when the array isn't contiguous (e.g. after a transpose)."),
    ],
  },
  {
    id: "broadcast",
    label: "Vectorize & Broadcast",
    sections: [
      plain("np-vec-model", "In plain English", "In Excel you write a formula once and drag it down. NumPy does the drag for you: prices * 1.18 applies GST to every price at once — no loop. Broadcasting is how NumPy lines up arrays of different sizes automatically."),
      card("np-arith", "Element-wise maths", "Syntax: + - * / // % ** between arrays or with a number", py`
import numpy as np
a = np.array([1, 2, 3])
b = np.array([10, 20, 30])
print(a + b, b / a, a ** 2, b % 7)
`),
      card("np-ufunc", "Universal functions (ufuncs)", "Syntax: np.sqrt · np.exp · np.log · np.abs · np.round(a, n) · np.clip(a, lo, hi)", py`
import numpy as np
x = np.array([1, 4, 9, -16])
print(np.sqrt(np.abs(x)))
print(np.round(np.log(np.array([1, 10, 100])), 2))
print(np.clip(np.array([-5, 3, 120]), 0, 100))
`),
      card("np-bcast", "Broadcasting in practice", "Rule: compare shapes from the right; sizes must be equal or 1", py`
import numpy as np
prices = np.array([[10, 20, 30], [40, 50, 60]])   # (2, 3)
tax = np.array([1.05, 1.10, 1.20])                # (3,)
print(prices * tax)
col = np.array([[100], [200]])                    # (2, 1)
print(prices + col)
`),
      ref("np-bcast-rules", "Will it broadcast?", ["Left", "Right", "Result"], [
        ["(3,)", "scalar", "(3,)"],
        ["(2, 3)", "(3,)", "(2, 3) ✓"],
        ["(2, 3)", "(2, 1)", "(2, 3) ✓"],
        ["(3, 1)", "(1, 4)", "(3, 4) ✓ outer grid"],
        ["(2, 3)", "(2,)", "ERROR ✗"],
      ]),
      card("np-where", "np.where — Excel's IF()", "Syntax: np.where(condition, value_if_true, value_if_false)", py`
import numpy as np
marks = np.array([78, 45, 91, 30])
print(np.where(marks >= 50, "Pass", "Fail"))
`),
      card("np-select", "np.select — nested IFs / IFS()", "Syntax: np.select([cond1, cond2], [val1, val2], default)", py`
import numpy as np
marks = np.array([95, 72, 55, 30])
grade = np.select([marks >= 90, marks >= 70, marks >= 50], ["A", "B", "C"], "F")
print(grade)
`),
      trap("np-int-div", "Trap: silent integer overflow", "int arrays wrap around without warning: np.array([200], dtype=np.int8) + 100 gives a negative number. Use int64/float64 for money and totals."),
      tip("np-tip-bcast", "Interview tip", "Fix '(2,3) vs (2,)' errors by reshaping the smaller array to (2, 1) with a[:, None] so it lines up with rows."),
    ],
  },
  {
    id: "stats",
    label: "Stats & Axis",
    sections: [
      plain("np-axis-model", "In plain English: axis", "axis=0 means 'go down the columns' — one answer per column (like a totals row at the bottom). axis=1 means 'go across the rows' — one answer per row (like a totals column on the right)."),
      card("np-agg", "Summary stats", "Syntax: a.sum() · a.mean() · np.median(a) · a.std() · a.min() · a.max()", py`
import numpy as np
marks = np.array([78, 82, 91, 67, 88])
print(marks.sum(), marks.mean(), np.median(marks))
print(round(marks.std(), 2), marks.min(), marks.max())
`),
      card("np-axis", "axis=0 vs axis=1", "Syntax: m.sum(axis=0) per column  ·  m.sum(axis=1) per row", py`
import numpy as np
sales = np.array([[10, 20, 30],    # store A: Jan Feb Mar
                  [40, 50, 60]])   # store B
print("per month:", sales.sum(axis=0))
print("per store:", sales.sum(axis=1))
`),
      card("np-arg", "Positions: argmax, argmin, argsort", "Syntax: a.argmax() → index of biggest  ·  np.argsort(a) → order", py`
import numpy as np
names = np.array(["Ada", "Bob", "Cat"])
score = np.array([70, 95, 82])
print("top:", names[score.argmax()])
print("ranked:", names[np.argsort(score)[::-1]])
`),
      card("np-pct", "Percentiles & quantiles", "Syntax: np.percentile(a, 90)  ·  np.quantile(a, [0.25, 0.75])", py`
import numpy as np
x = np.arange(1, 101)
print(np.percentile(x, 90), np.quantile(x, [0.25, 0.75]))
`),
      card("np-cum", "Running totals & changes", "Syntax: np.cumsum(a) · np.diff(a)", py`
import numpy as np
daily = np.array([100, 120, 90, 150])
print(np.cumsum(daily))
print(np.diff(daily))
`),
      card("np-unique", "Unique values & counts", "Syntax: np.unique(a, return_counts=True)", py`
import numpy as np
city = np.array(["Pune", "Delhi", "Pune", "Goa", "Pune"])
vals, counts = np.unique(city, return_counts=True)
print(dict(zip(vals, counts)))
`),
      card("np-nan", "Missing values (NaN)", "Syntax: np.isnan(a) · np.nanmean(a) · np.nansum(a)", py`
import numpy as np
x = np.array([10, np.nan, 30])
print(x.mean())          # nan!
print(np.nanmean(x), np.isnan(x).sum())
`),
      trap("np-ddof", "Trap: std differs from pandas", "NumPy std() uses ddof=0 (population). pandas .std() uses ddof=1 (sample). Pass ddof=1 to match pandas / Excel STDEV.S."),
      tip("np-tip-nan", "Interview tip", "NaN != NaN, so x == np.nan is always False. Always use np.isnan(x)."),
    ],
  },
  {
    id: "linalg",
    label: "Matrix & Recipes",
    sections: [
      plain("np-mat-model", "In plain English", "Matrix multiplication is Excel's SUMPRODUCT done for every row–column pair at once. It powers portfolio maths, regressions and machine learning."),
      card("np-matmul", "Matrix multiply: @", "Syntax: A @ B  (shape rule: (m×n) @ (n×p) → (m×p))  ·  * is element-wise!", py`
import numpy as np
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])
print(A @ B)
print(A * B)   # different!
`),
      card("np-linalg", "Linear algebra", "Syntax: np.linalg.inv · det · solve(A, b) · norm", py`
import numpy as np
A = np.array([[2, 1], [1, 3]])
b = np.array([5, 10])
print(np.linalg.solve(A, b))       # solve 2x+y=5, x+3y=10
print(round(np.linalg.det(A), 2))
print(np.linalg.norm([3, 4]))
`),
      card("np-portfolio", "Recipe: weighted portfolio return", "Syntax: weights @ returns", py`
import numpy as np
weights = np.array([0.5, 0.3, 0.2])
returns = np.array([0.12, 0.08, 0.15])
print(f"Portfolio return: {weights @ returns:.2%}")
`),
      card("np-zscore", "Recipe: z-score normalisation", "Syntax: (X - X.mean(axis=0)) / X.std(axis=0)", py`
import numpy as np
X = np.array([[50, 1000], [60, 1500], [70, 2000]], dtype=float)
Z = (X - X.mean(axis=0)) / X.std(axis=0)
print(Z.round(2))
`),
      card("np-moving", "Recipe: 3-day moving average", "Syntax: np.convolve(a, np.ones(k)/k, mode='valid')", py`
import numpy as np
price = np.array([10, 12, 11, 15, 18, 17])
print(np.convolve(price, np.ones(3) / 3, mode="valid").round(2))
`),
      card("np-outlier", "Recipe: remove outliers (IQR)", "Syntax: keep q1 - 1.5·IQR ≤ x ≤ q3 + 1.5·IQR", py`
import numpy as np
x = np.array([12, 14, 13, 15, 14, 90, 13])
q1, q3 = np.percentile(x, [25, 75])
iqr = q3 - q1
print(x[(x >= q1 - 1.5 * iqr) & (x <= q3 + 1.5 * iqr)])
`),
      card("np-students", "Recipe: class report card", "Combines axis stats, argmax and masks", py`
import numpy as np
marks = np.array([[78, 82, 75], [91, 88, 94], [67, 72, 70], [55, 60, 45]])
print("subject avg:", marks.mean(axis=0).round(1))
print("top student:", marks.mean(axis=1).argmax())
print("passed all:", (marks >= 50).all(axis=1))
`),
      trap("np-star", "Trap: * is not matrix multiply", "A * B multiplies cell-by-cell. Use A @ B for real matrix multiplication."),
      tip("np-tip-vec", "Interview tip: why vectorise?", "Replacing a Python for-loop with one NumPy expression moves the loop into C — usually 50×+ faster. Interviewers love asking you to rewrite a loop with np.where or broadcasting."),
    ],
  },
];
