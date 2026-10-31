import type { Section, TabContent } from "@/lib/types";

// Pocket-card helpers (same pattern as sql-tabs): purpose + template + runnable example.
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

export const pythonTabs: TabContent[] = [
  {
    id: "basics",
    label: "Basics & Operators",
    sections: [
      card("py-vars", "Variables & types", "Syntax: name = value  ·  type(x)  ·  isinstance(x, int)", py`
name, age, height, active = "Ada", 36, 1.72, True
print(type(name), type(age), type(height), type(active))
print(isinstance(age, (int, float)))
`),
      card("py-cast", "Type conversion", "Syntax: int(x) float(x) str(x) bool(x) list(x)", py`
print(int("42") + 1, float("3.5"), str(99) + "!")
print(int(7.9), round(7.9))        # int() truncates
print(bool(0), bool(""), bool([]), bool("0"))
print(list("abc"))
`),
      ref("py-ops-ref", "Operators reference", ["Operator", "Meaning", "Example → Result"], [
        ["+ - * /", "Arithmetic (/ always float)", "7 / 2 → 3.5"],
        ["//", "Floor division", "7 // 2 → 3  ·  -7 // 2 → -4"],
        ["%", "Modulo (remainder)", "7 % 2 → 1"],
        ["**", "Power", "2 ** 10 → 1024"],
        ["== !=  < > <= >=", "Comparison", "1 < 5 < 10 → True"],
        ["is / is not", "Same object (identity)", "x is None"],
        ["and or not", "Logical (short-circuit)", "0 or 'default' → 'default'"],
        ["in / not in", "Membership", "'a' in 'data' → True"],
        ["+= -= *= //=", "Augmented assignment", "x += 1"],
      ]),
      card("py-arith", "Arithmetic in action", "// floors toward −∞, % takes sign of divisor", py`
print(7 / 2, 7 // 2, 7 % 2, 2 ** 10)
print(-7 // 2, -7 % 2)
print(divmod(17, 5))   # (quotient, remainder)
`),
      card("py-compare", "Comparison chaining & identity", "Syntax: a < x < b  ·  x is None", py`
x = 5
print(1 < x < 10)
a = [1, 2]; b = [1, 2]
print(a == b, a is b)    # equal values, different objects
val = None
print(val is None)
`),
      card("py-logic", "Logical & short-circuit", "and/or return an operand, not always True/False", py`
print(True and False, True or False, not True)
name = ""
print(name or "Guest")       # fallback value
print(0 and 1/0)             # 1/0 never runs
`),
      card("py-ternary", "Ternary expression", "Syntax: a if condition else b", py`
score = 72
grade = "Pass" if score >= 40 else "Fail"
print(grade)
`),
      card("py-walrus", "Walrus operator :=", "Assign inside an expression (Python 3.8+)", py`
data = [3, 8, 1, 9, 4]
if (n := len(data)) > 3:
    print(f"List has {n} items")
`),
      trap("py-float-trap", "Trap: float precision", "0.1 + 0.2 == 0.3 is False (gives 0.30000000000000004). Compare floats with math.isclose(a, b) or round(), never ==."),
      tip("py-basics-tip", "Interview tip", "Know falsy values cold: 0, 0.0, '', [], {}, set(), None, False. Everything else is truthy — even '0' and [0]."),
    ],
  },
  {
    id: "strings",
    label: "Strings & RegEx",
    sections: [
      card("py-fstring", "f-strings & formatting", "Syntax: f\"{expr:format}\"  ·  :.2f  :,  :>10  :%", py`
name, pi, big, rate = "Ada", 3.14159, 1234567, 0.256
print(f"Hi {name}! pi={pi:.2f}")
print(f"{big:,}  {rate:.1%}")
print(f"[{name:>8}] [{name:<8}] [{name:^8}]")
print(f"{pi=}")            # debug format
`),
      card("py-str-methods", "Core string methods", "strip · lower/upper/title · replace · split · join", py`
s = "  Hello, Data World  "
print(repr(s.strip()), s.lower().strip(), s.title().strip())
print(s.strip().replace("World", "Analyst"))
parts = "a,b,c".split(",")
print(parts, "-".join(parts))
`),
      card("py-str-search", "Search & test", "find · index · count · startswith · endswith · isdigit", py`
email = "ada@company.com"
print(email.find("@"), email.count("a"))
print(email.startswith("ada"), email.endswith(".com"))
print("123".isdigit(), "abc".isalpha(), " ".isspace())
print(email.find("zzz"))   # -1 (index() would raise)
`),
      card("py-slice", "Slicing", "Syntax: s[start:stop:step]  (stop excluded)", py`
s = "Python"
print(s[0], s[-1], s[0:3], s[2:], s[:-2])
print(s[::2], s[::-1])     # every 2nd, reversed
`),
      card("py-regex", "RegEx essentials (re)", "re.search · re.findall · re.sub · re.split", py`
import re
text = "Order #123 cost $45.50, order #456 cost $12.00"
print(re.findall(r"#(\d+)", text))
print(re.findall(r"\$(\d+\.\d+)", text))
m = re.search(r"cost \$(\d+)", text)
print(m.group(1))
print(re.sub(r"\d", "X", "Call 555-1234"))
print(re.split(r"[,;]\s*", "a, b;c"))
`),
      ref("py-regex-ref", "RegEx cheat table", ["Pattern", "Matches"], [
        ["\\d  \\D", "Digit / non-digit"],
        ["\\w  \\W", "Word char [A-Za-z0-9_] / non-word"],
        ["\\s", "Whitespace"],
        [".", "Any char except newline"],
        ["* + ? {m,n}", "0+, 1+, 0-1, m to n repeats"],
        ["^ $", "Start / end of string"],
        ["[abc] [^abc]", "Any of / none of"],
        ["( )", "Capture group"],
      ]),
      trap("py-str-trap", "Trap: strings are immutable", "s.upper() returns a NEW string — s itself is unchanged. Write s = s.upper(). Always use raw strings r\"...\" for regex patterns."),
    ],
  },
  {
    id: "collections",
    label: "Lists, Dicts, Sets",
    sections: [
      card("py-list", "Lists", "append · extend · insert · pop · remove · index", py`
nums = [3, 1, 4]
nums.append(1); nums.extend([5, 9]); nums.insert(0, 2)
print(nums)
print(nums.pop(), nums.pop(0), nums)
nums.remove(1)             # first matching value
print(nums, len(nums), nums.index(4))
`),
      card("py-sort", "sort() vs sorted()", "list.sort() in place → None; sorted(x) returns new list", py`
scores = [70, 95, 82]
print(sorted(scores, reverse=True), scores)
scores.sort(); print(scores)
people = [("Ada", 36), ("Bob", 25)]
print(sorted(people, key=lambda p: p[1]))
`),
      card("py-tuple", "Tuples & unpacking", "Immutable; a, b = b, a  ·  head, *rest = seq", py`
point = (3, 4)
x, y = point
a, b = 1, 2; a, b = b, a
first, *middle, last = [1, 2, 3, 4, 5]
print(x, y, a, b, first, middle, last)
`),
      card("py-dict", "Dictionaries", "d[k] · d.get(k, default) · items() · update · pop", py`
emp = {"name": "Ada", "dept": "Data"}
emp["salary"] = 90000
print(emp.get("age", "n/a"))
for k, v in emp.items():
    print(k, "->", v)
print(emp | {"city": "Pune"})       # merge (3.9+)
print(emp.pop("salary"), list(emp.keys()))
`),
      card("py-dict-count", "Counting pattern", "dict.get · setdefault · collections.Counter", py`
from collections import Counter, defaultdict
words = "a b a c b a".split()
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print(counts)
print(Counter(words).most_common(2))
groups = defaultdict(list)
for w in words: groups[w].append(w)
print(dict(groups))
`),
      card("py-set", "Sets", "Unique values; | & - ^ set algebra", py`
a, b = {1, 2, 3}, {2, 3, 4}
print(a | b, a & b, a - b, a ^ b)
print(set([1, 1, 2, 2]))   # dedupe
a.add(9); a.discard(100)   # discard: no error if missing
print(3 in a)
`),
      card("py-iter", "enumerate · zip · reversed", "Pythonic iteration helpers", py`
names, scores = ["Ada", "Bob"], [91, 78]
for i, n in enumerate(names, start=1):
    print(i, n)
print(dict(zip(names, scores)))
print(list(reversed(names)))
`),
      ref("py-coll-ref", "Which collection?", ["Type", "Ordered", "Mutable", "Duplicates", "Use for"], [
        ["list [ ]", "Yes", "Yes", "Yes", "Sequences of items"],
        ["tuple ( )", "Yes", "No", "Yes", "Fixed records, dict keys"],
        ["dict { k: v }", "Yes (3.7+)", "Yes", "Keys unique", "Lookups by key"],
        ["set { }", "No", "Yes", "No", "Uniqueness, membership"],
      ]),
      trap("py-copy-trap", "Trap: aliasing & copies", "b = a does NOT copy a list — both names point to one object. Use a.copy() / a[:] (shallow) or copy.deepcopy(a) for nested data. Also: {} is an empty dict; empty set is set()."),
    ],
  },
  {
    id: "control",
    label: "Loops & Comprehensions",
    sections: [
      card("py-if", "if / elif / else", "Indentation defines blocks", py`
marks = 78
if marks >= 90:
    print("A")
elif marks >= 75:
    print("B")
else:
    print("C")
`),
      card("py-for", "for & range()", "Syntax: range(start, stop, step) — stop excluded", py`
print(list(range(5)), list(range(2, 10, 3)), list(range(5, 0, -1)))
total = 0
for n in range(1, 6):
    total += n
print(total)
`),
      card("py-while", "while · break · continue", "Loop until condition false", py`
n = 0
while True:
    n += 1
    if n % 2 == 0:
        continue
    if n > 7:
        break
    print(n, end=" ")
`),
      card("py-for-else", "for ... else", "else runs only if loop did NOT break", py`
for n in [3, 5, 7]:
    if n % 2 == 0:
        print("found even", n); break
else:
    print("no even numbers")
`),
      card("py-listcomp", "List comprehension", "Syntax: [expr for x in seq if cond]", py`
nums = [1, 2, 3, 4, 5, 6]
print([n ** 2 for n in nums])
print([n for n in nums if n % 2 == 0])
print(["even" if n % 2 == 0 else "odd" for n in nums])
print([(r, c) for r in range(2) for c in range(2)])
`),
      card("py-dictcomp", "Dict & set comprehensions", "{k: v for ...}  ·  {x for ...}", py`
names = ["ada", "bob", "cy"]
print({n: len(n) for n in names})
print({len(n) for n in names})
prices = {"a": 10, "b": 50}
print({k: v * 1.18 for k, v in prices.items() if v > 20})
`),
      card("py-gen", "Generator expressions", "(expr for x in seq) — lazy, memory-light", py`
squares = (n * n for n in range(1_000_000))
print(sum(squares))
print(any(n > 3 for n in [1, 5]), all(n > 0 for n in [1, 5]))
print(min([4, 2, 8]), max("abc"), sum([1, 2, 3], 10))
`),
      trap("py-mutate-trap", "Trap: modifying while iterating", "Removing items from a list inside `for x in lst` skips elements. Build a new list with a comprehension instead: lst = [x for x in lst if keep(x)]."),
    ],
  },
  {
    id: "functions",
    label: "Functions & Lambdas",
    sections: [
      card("py-def", "Defining functions", "def name(pos, kw=default) -> type:  return value", py`
def net_price(price: float, tax: float = 0.18) -> float:
    """Return price including tax."""
    return round(price * (1 + tax), 2)

print(net_price(100), net_price(100, tax=0.05))
`),
      card("py-args", "*args and **kwargs", "*args → tuple of extras, **kwargs → dict of named extras", py`
def summary(*args, **kwargs):
    print("args:", args)
    print("kwargs:", kwargs)

summary(1, 2, 3, unit="kg", round=True)
nums = [4, 5]
print(max(*nums))          # unpack into args
`),
      card("py-multi-return", "Multiple return values", "Returns a tuple — unpack it", py`
def stats(xs):
    return min(xs), max(xs), sum(xs) / len(xs)

lo, hi, avg = stats([4, 8, 15, 16])
print(lo, hi, avg)
`),
      card("py-lambda", "lambda", "Syntax: lambda args: expression", py`
square = lambda x: x * x
print(square(6))
emps = [{"n": "Ada", "s": 90}, {"n": "Bob", "s": 70}]
print(sorted(emps, key=lambda e: e["s"], reverse=True))
`),
      card("py-map-filter", "map · filter · reduce", "Functional tools (comprehensions often clearer)", py`
from functools import reduce
nums = [1, 2, 3, 4]
print(list(map(lambda x: x * 10, nums)))
print(list(filter(lambda x: x % 2 == 0, nums)))
print(reduce(lambda a, b: a * b, nums))
`),
      card("py-scope", "Scope (LEGB) · global · nonlocal", "Local → Enclosing → Global → Built-in", py`
count = 0
def inc():
    global count
    count += 1

def outer():
    x = 1
    def inner():
        nonlocal x
        x += 1
    inner(); return x

inc(); print(count, outer())
`),
      trap("py-default-trap", "Trap: mutable default argument", "def add(item, lst=[]) shares ONE list across all calls. Use def add(item, lst=None): lst = lst or [] — a top interview question."),
      tip("py-func-tip", "Interview tip", "Functions are first-class objects: you can pass them as arguments, return them, and store them in dicts. That's what makes key=, map() and decorators work."),
    ],
  },
  {
    id: "math-more",
    label: "Math, Stats, Dates & Errors",
    sections: [
      card("py-builtin-math", "Built-in math", "abs · round · divmod · pow · min · max · sum", py`
print(abs(-7), round(3.14159, 2), round(2.5), round(3.5))
print(divmod(17, 5), pow(2, 5), pow(2, 5, 3))
print(min(4, 9, 1), max([4, 9, 1]), sum([1.5, 2.5]))
`),
      card("py-math-round", "math: rounding", "math.floor · math.ceil · math.trunc", py`
import math
for x in (2.7, -2.7):
    print(x, math.floor(x), math.ceil(x), math.trunc(x))
`),
      card("py-math-pow", "math: powers & roots", "math.sqrt · math.isqrt · math.pow · math.exp", py`
import math
print(math.sqrt(16), math.isqrt(17), math.pow(2, 3), math.exp(1))
print(27 ** (1/3))         # cube root
`),
      card("py-math-log", "math: logarithms", "math.log(x, base) · log10 · log2", py`
import math
print(math.log(math.e), math.log(100, 10), math.log10(1000), math.log2(8))
# compound growth: years to double at 8%
print(round(math.log(2) / math.log(1.08), 1))
`),
      card("py-math-int", "math: integers & combinatorics", "gcd · lcm · factorial · comb · perm", py`
import math
print(math.gcd(12, 18), math.lcm(4, 6), math.factorial(5))
print(math.comb(5, 2), math.perm(5, 2))   # nCr, nPr
`),
      card("py-math-const", "math: constants & checks", "pi · e · inf · nan · isclose · isnan · degrees/radians", py`
import math
print(math.pi, math.e, math.inf > 10**100)
print(math.isclose(0.1 + 0.2, 0.3), math.isnan(float("nan")))
print(math.degrees(math.pi), math.radians(180), math.sin(math.pi / 2))
print(math.hypot(3, 4))
`),
      ref("py-math-ref", "math module quick reference", ["Function", "Does", "Example → Result"], [
        ["math.floor / ceil", "Round down / up", "floor(2.7) → 2"],
        ["math.trunc", "Drop decimals toward 0", "trunc(-2.7) → -2"],
        ["math.sqrt / isqrt", "Square root (float / int)", "isqrt(17) → 4"],
        ["math.log(x, b)", "Log base b (default e)", "log(8, 2) → 3.0"],
        ["math.exp(x)", "e ** x", "exp(0) → 1.0"],
        ["math.gcd / lcm", "Greatest common divisor / least multiple", "gcd(12,18) → 6"],
        ["math.factorial", "n!", "factorial(5) → 120"],
        ["math.comb / perm", "nCr / nPr", "comb(5,2) → 10"],
        ["math.isclose", "Safe float equality", "isclose(0.1+0.2, 0.3) → True"],
        ["math.fsum", "Precise float sum", "fsum([0.1]*10) → 1.0"],
      ]),
      card("py-stats-center", "statistics: central tendency", "mean · median · mode · multimode", py`
import statistics as st
data = [10, 20, 20, 30, 45, 90]
print(st.mean(data), st.median(data), st.mode(data))
print(st.multimode([1, 1, 2, 2, 3]))
print(round(st.geometric_mean([1.1, 1.2, 1.05]), 4))
`),
      card("py-stats-spread", "statistics: spread", "stdev · pstdev · variance · quantiles", py`
import statistics as st
data = [10, 20, 20, 30, 45, 90]
print(round(st.stdev(data), 2), round(st.pstdev(data), 2))
print(round(st.variance(data), 2))
print(st.quantiles(data, n=4))   # Q1, Q2, Q3
`),
      card("py-stats-zscore", "Real-world: z-score outliers", "z = (x − mean) / stdev; |z| > 2 → outlier", py`
import statistics as st
sales = [120, 130, 125, 128, 400, 122]
mu, sd = st.mean(sales), st.stdev(sales)
for s in sales:
    z = (s - mu) / sd
    if abs(z) > 2: print("outlier:", s, round(z, 2))
`),
      card("py-datetime", "datetime essentials", "now · strftime · strptime · timedelta", py`
from datetime import datetime, date, timedelta
d = datetime.strptime("2026-03-15", "%Y-%m-%d")
print(d.strftime("%d %b %Y, %A"))
print(d + timedelta(days=30), (date(2026, 12, 31) - d.date()).days)
print(d.year, d.month, d.weekday())
`),
      card("py-try", "try / except / else / finally", "Catch specific exceptions first", py`
def safe_div(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        return "cannot divide by zero"
    except TypeError as err:
        return f"bad type: {err}"
    else:
        return result
    finally:
        print("checked", a, b)

print(safe_div(10, 2)); print(safe_div(1, 0)); print(safe_div(1, "x"))
`),
      card("py-raise", "raise custom errors", "raise ValueError(\"message\")", py`
def set_age(age):
    if age < 0:
        raise ValueError("age must be >= 0")
    return age

try:
    set_age(-5)
except ValueError as e:
    print("Error:", e)
`),
      card("py-files", "File I/O with context manager", "with open(path, mode) as f: — auto-closes", py`
with open("report.csv", "w") as f:
    f.write("name,score\nAda,91\nBob,78\n")

with open("report.csv") as f:
    header = f.readline().strip()
    rows = [line.strip().split(",") for line in f]
print(header, rows)
`),
      trap("py-round-trap", "Trap: banker's rounding", "round(2.5) → 2 and round(3.5) → 4 (rounds half to even). For classic rounding use math.floor(x + 0.5) or the decimal module. Also: never use a bare `except:` — it hides real bugs."),
      tip("py-math-tip", "Interview tip", "stdev() = sample (n−1), pstdev() = population (n). Pandas .std() defaults to sample; NumPy np.std() defaults to population — a classic gotcha."),
    ],
  },
];
