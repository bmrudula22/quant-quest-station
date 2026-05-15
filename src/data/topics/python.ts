import type { Topic } from "@/lib/types";

export const pythonTopic: Topic = {
  id: "python",
  title: "Python",
  short: "Programming for analysts",
  description: "Python fundamentals every data analyst needs: data structures, control flow, files and APIs.",
  icon: "Code2",
  difficulty: "beginner",
  estMinutes: 80,
  color: "from-amber-500 to-yellow-500",
  useCases: [
    "Automating weekly Excel report generation",
    "Pulling data from a REST API and saving as CSV",
    "Cleaning messy customer records before loading to a warehouse",
  ],
  tabs: [
    {
      id: "basics",
      label: "Basics",
      sections: [
        {
          id: "vars",
          title: "Variables & types",
          type: "code",
          language: "python",
          code: `name = "Ada"          # str\nage = 36              # int\nheight = 1.72         # float\nactive = True         # bool\nfriends = ["Alan"]    # list\nprofile = {"city": "London"}  # dict\n\nprint(type(name), type(age))`,
          output: "<class 'str'> <class 'int'>",
        },
        {
          id: "ops",
          title: "Operators",
          type: "table",
          headers: ["Operator", "Use"],
          rows: [
            ["+ - * / //", "Arithmetic (// is floor div)"],
            ["%  **", "Modulo / power"],
            ["== != < > <= >=", "Comparison"],
            ["and  or  not", "Logical"],
            ["in  not in", "Membership"],
          ],
        },
      ],
    },
    {
      id: "functions",
      label: "Data Structures",
      sections: [
        {
          id: "list",
          title: "Lists",
          type: "code",
          language: "python",
          code: `nums = [3, 1, 4, 1, 5, 9]\nnums.append(2)\nnums.sort()\nfirst, *rest = nums\nsquared = [n * n for n in nums if n > 1]`,
        },
        {
          id: "dict",
          title: "Dictionaries",
          type: "code",
          language: "python",
          code: `user = {"name": "Ada", "role": "analyst"}\nuser["team"] = "Insights"\nfor key, value in user.items():\n    print(key, value)\n\n# .get with default\nrole = user.get("role", "n/a")`,
        },
        {
          id: "set-tuple",
          title: "Sets & tuples",
          type: "code",
          language: "python",
          code: `unique = set([1, 1, 2, 3, 3])  # {1, 2, 3}\npoint = (10, 20)               # immutable tuple\nx, y = point                   # unpacking`,
        },
      ],
    },
    {
      id: "examples",
      label: "Logic & Functions",
      sections: [
        {
          id: "loops",
          title: "Loops & conditions",
          type: "code",
          language: "python",
          code: `for i in range(5):\n    if i % 2 == 0:\n        print(i, "even")\n    else:\n        print(i, "odd")\n\nn = 0\nwhile n < 3:\n    n += 1`,
        },
        {
          id: "funcs",
          title: "Functions",
          type: "code",
          language: "python",
          code: `def discount(price: float, pct: float = 0.1) -> float:\n    """Return price after applying pct discount."""\n    return round(price * (1 - pct), 2)\n\ndiscount(99.99)        # 89.99\ndiscount(99.99, 0.25)  # 74.99`,
        },
        {
          id: "lambda",
          title: "Lambdas + map / filter",
          type: "code",
          language: "python",
          code: `prices = [10, 20, 30]\nwith_tax = list(map(lambda p: p * 1.2, prices))\ncheap    = list(filter(lambda p: p < 25, prices))`,
        },
      ],
    },
    {
      id: "shortcuts",
      label: "Files & APIs",
      sections: [
        {
          id: "csv",
          title: "Read & write CSV",
          type: "code",
          language: "python",
          code: `import csv\n\nwith open("orders.csv", newline="") as f:\n    reader = csv.DictReader(f)\n    rows = [r for r in reader if float(r["total"]) > 100]\n\nwith open("big_orders.csv", "w", newline="") as out:\n    writer = csv.DictWriter(out, fieldnames=rows[0].keys())\n    writer.writeheader()\n    writer.writerows(rows)`,
        },
        {
          id: "json",
          title: "JSON",
          type: "code",
          language: "python",
          code: `import json\n\ndata = json.loads('{"name":"Ada","age":36}')\ntext = json.dumps(data, indent=2)`,
        },
        {
          id: "api",
          title: "Fetch from a REST API",
          type: "code",
          language: "python",
          code: `import requests\n\nres = requests.get("https://api.example.com/sales", params={"day": "2024-12-01"})\nres.raise_for_status()\nsales = res.json()\nprint(len(sales), "records")`,
        },
        {
          id: "exceptions",
          title: "Exception handling",
          type: "code",
          language: "python",
          code: `try:\n    value = int(user_input)\nexcept ValueError as err:\n    print("not a number:", err)\nfinally:\n    print("done")`,
        },
      ],
    },
    {
      id: "practice",
      label: "Tips",
      sections: [
        {
          id: "tip-fstring",
          title: "f-strings everywhere",
          type: "callout",
          variant: "tip",
          body: "Prefer f\"Hello {name}, you have {count} orders\" over .format() or % formatting — it's faster and clearer.",
        },
        {
          id: "tip-comp",
          title: "List comprehensions",
          type: "callout",
          variant: "tip",
          body: "[expr for x in iterable if cond] is idiomatic Python and almost always more readable than the equivalent loop.",
        },
      ],
    },
  ],
  interview: [
    {
      id: "p1",
      question: "What's the difference between a list and a tuple?",
      answer: "Lists are mutable and use []; tuples are immutable and use (). Tuples are slightly faster and hashable, so they can be dict keys.",
      difficulty: "beginner",
    },
    {
      id: "p2",
      question: "How is a dict different from a set?",
      answer: "Both use a hash table; dicts store key-value pairs, sets store unique values only. Both have O(1) average lookup.",
      difficulty: "beginner",
    },
    {
      id: "p3",
      question: "Explain *args and **kwargs.",
      answer: "*args collects positional args into a tuple; **kwargs collects keyword args into a dict. Used to write flexible function signatures and to forward arguments.",
      difficulty: "intermediate",
    },
    {
      id: "p4",
      question: "What is a list comprehension and when would you use one?",
      answer: "A concise expression to build a list from an iterable: [x*x for x in nums if x > 0]. Use it for short transforms; fall back to a loop when logic gets complex.",
      difficulty: "beginner",
    },
    {
      id: "p5",
      question: "What does the with statement do?",
      answer: "It opens a context manager that guarantees cleanup (e.g. closing a file) even when exceptions occur. Equivalent to try/finally.",
      difficulty: "intermediate",
    },
  ],
};
