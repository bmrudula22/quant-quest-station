import type { Topic } from "@/lib/types";

export const excelTopic: Topic = {
  id: "excel",
  title: "Excel",
  short: "Spreadsheet mastery",
  description: "Formulas, lookups, pivots and dashboards — the universal data analyst tool.",
  icon: "FileSpreadsheet",
  difficulty: "beginner",
  estMinutes: 70,
  color: "from-green-500 to-emerald-600",
  useCases: [
    "Building a monthly KPI dashboard for finance",
    "Cleaning sales exports with TEXT and DATE functions",
    "Joining two tables with VLOOKUP or XLOOKUP",
  ],
  tabs: [
    {
      id: "basics",
      label: "Basics",
      sections: [
        {
          id: "refs",
          title: "Cell references",
          type: "table",
          headers: ["Type", "Example", "Behavior when copied"],
          rows: [
            ["Relative", "A1", "Adjusts row & column"],
            ["Absolute", "$A$1", "Locked"],
            ["Mixed (col)", "$A1", "Column locked, row moves"],
            ["Mixed (row)", "A$1", "Row locked, column moves"],
          ],
        },
        {
          id: "tables",
          title: "Convert range to Table (Ctrl+T)",
          type: "callout",
          variant: "tip",
          body: "Tables enable structured references like Sales[Total], auto-extend formulas to new rows, and power slicers. Always start by formatting your data as a Table.",
        },
      ],
    },
    {
      id: "functions",
      label: "Formulas",
      sections: [
        {
          id: "core",
          title: "Core math",
          type: "table",
          headers: ["Formula", "What it does"],
          rows: [
            ["=SUM(A2:A100)", "Add a range"],
            ["=AVERAGE(A2:A100)", "Mean"],
            ["=COUNT(A2:A100)", "Count numbers"],
            ["=COUNTA(A2:A100)", "Count non-empty cells"],
            ["=MIN / MAX", "Smallest / largest"],
          ],
        },
        {
          id: "logic",
          title: "Logical formulas",
          type: "code",
          language: "excel",
          code: `=IF(B2>1000, "VIP", "Standard")\n=IF(AND(B2>1000, C2="paid"), "Send gift", "")\n=IFS(B2<100,"S", B2<500,"M", TRUE,"L")`,
        },
        {
          id: "countif",
          title: "COUNTIF / SUMIF / SUMIFS",
          type: "code",
          language: "excel",
          code: `=COUNTIF(Region, "EU")\n=SUMIF(Region, "EU", Sales)\n=SUMIFS(Sales, Region, "EU", Status, "Paid")\n=AVERAGEIFS(Sales, Region, "EU", OrderDate, ">="&DATE(2024,1,1))`,
        },
        {
          id: "text",
          title: "Text & date",
          type: "code",
          language: "excel",
          code: `=LEFT(A2, 3)\n=RIGHT(A2, 4)\n=MID(A2, 5, 2)\n=LEN(A2)\n=TRIM(A2)\n=UPPER(A2)  =LOWER(A2)  =PROPER(A2)\n=TEXT(A2, "yyyy-mm-dd")\n=DATEDIF(A2, TODAY(), "Y")  & " years"`,
        },
      ],
    },
    {
      id: "examples",
      label: "Lookups",
      sections: [
        {
          id: "vlookup",
          title: "VLOOKUP",
          type: "code",
          language: "excel",
          code: `=VLOOKUP(A2, Products!A:D, 4, FALSE)\n-- A2 is the lookup value\n-- Products!A:D is the lookup range\n-- 4 = column index to return\n-- FALSE = exact match`,
        },
        {
          id: "xlookup",
          title: "XLOOKUP — modern replacement",
          type: "code",
          language: "excel",
          code: `=XLOOKUP(A2, Products[ID], Products[Price], "Not found")\n=XLOOKUP(A2, Products[ID], Products[[Name]:[Price]])`,
        },
        {
          id: "indexmatch",
          title: "INDEX + MATCH",
          type: "code",
          language: "excel",
          code: `=INDEX(Products[Price], MATCH(A2, Products[ID], 0))`,
        },
        {
          id: "lookup-cmp",
          title: "Which lookup should I use?",
          type: "table",
          headers: ["Function", "Best for"],
          rows: [
            ["XLOOKUP", "Default in modern Excel — flexible, supports left lookups"],
            ["INDEX/MATCH", "Older Excel, more flexibility, can return any column"],
            ["VLOOKUP", "Simple right-of-key lookups in legacy workbooks"],
          ],
        },
      ],
    },
    {
      id: "shortcuts",
      label: "Shortcuts",
      sections: [
        {
          id: "shortcuts-tbl",
          title: "Essential shortcuts",
          type: "table",
          headers: ["Shortcut", "Action"],
          rows: [
            ["Ctrl + T", "Convert to Table"],
            ["Ctrl + Shift + L", "Toggle filters"],
            ["Ctrl + Arrow", "Jump to edge of data"],
            ["Ctrl + Shift + Arrow", "Select to edge"],
            ["Alt + =", "AutoSum"],
            ["F4", "Toggle absolute reference"],
            ["Ctrl + ;", "Insert today's date"],
            ["Ctrl + Shift + $", "Currency format"],
            ["Ctrl + Shift + %", "Percentage format"],
            ["Alt + N + V", "Insert PivotTable"],
            ["Ctrl + K", "Insert hyperlink"],
            ["Ctrl + 1", "Format cells dialog"],
          ],
        },
      ],
    },
    {
      id: "practice",
      label: "Pivots & Dashboards",
      sections: [
        {
          id: "pivot",
          title: "PivotTable workflow",
          type: "concept",
          body: "Select your Table → Insert → PivotTable. Drag fields into Rows, Columns, Values, Filters. Right-click a value → Summarize Values By to switch between Sum, Count, Average. Add Slicers for interactive filtering.",
        },
        {
          id: "dashboards",
          title: "Dashboard checklist",
          type: "callout",
          variant: "info",
          body: "1) Format source data as Tables · 2) Build PivotTables on a hidden sheet · 3) Build PivotCharts and KPI cards on the dashboard sheet · 4) Connect Slicers to multiple Pivots via Report Connections · 5) Lock everything except slicers.",
        },
      ],
    },
  ],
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
