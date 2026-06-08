// Client-side code runners. Lazy-loads Pyodide and SQL.js from CDN on first use.
/* eslint-disable @typescript-eslint/no-explicit-any */

declare global {
  interface Window {
    loadPyodide?: (opts: { indexURL: string }) => Promise<any>;
    initSqlJs?: (opts: { locateFile: (f: string) => string }) => Promise<any>;
  }
}

const PYODIDE_VERSION = "0.26.2";
const PYODIDE_BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
const SQLJS_VERSION = "1.10.3";
const SQLJS_BASE = `https://cdnjs.cloudflare.com/ajax/libs/sql.js/${SQLJS_VERSION}/`;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-src="${src}"]`) as HTMLScriptElement | null;
    if (existing) {
      if (existing.dataset.loaded === "true") return resolve();
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error(`Failed to load ${src}`)));
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.dataset.src = src;
    s.onload = () => {
      s.dataset.loaded = "true";
      resolve();
    };
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(s);
  });
}

let pyodidePromise: Promise<any> | null = null;
const loadedPyPackages = new Set<string>();

export async function getPyodide(): Promise<any> {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      await loadScript(`${PYODIDE_BASE}pyodide.js`);
      const py = await window.loadPyodide!({ indexURL: PYODIDE_BASE });
      return py;
    })();
  }
  return pyodidePromise;
}

function detectPyPackages(code: string): string[] {
  const pkgs: string[] = [];
  if (/\b(import\s+pandas|from\s+pandas\b)/.test(code)) pkgs.push("pandas");
  if (/\b(import\s+numpy|from\s+numpy\b)/.test(code)) pkgs.push("numpy");
  if (/\b(import\s+matplotlib|from\s+matplotlib\b)/.test(code)) pkgs.push("matplotlib");
  return pkgs;
}

export async function runPython(code: string): Promise<string> {
  const py = await getPyodide();
  const pkgs = detectPyPackages(code).filter((p) => !loadedPyPackages.has(p));
  if (pkgs.length) {
    await py.loadPackage(pkgs);
    pkgs.forEach((p) => loadedPyPackages.add(p));
  }
  let buffer = "";
  py.setStdout({ batched: (s: string) => (buffer += s + "\n") });
  py.setStderr({ batched: (s: string) => (buffer += s + "\n") });
  try {
    const result = await py.runPythonAsync(code);
    if (result !== undefined && result !== null) {
      // If last expression returned a value, show it
      try {
        const repr = py.globals.get("repr")(result);
        buffer += String(repr) + "\n";
      } catch {
        buffer += String(result) + "\n";
      }
    }
    return buffer.trim() || "(no output)";
  } catch (e: any) {
    return (buffer + (e?.message ?? String(e))).trim();
  }
}

let sqlPromise: Promise<any> | null = null;
let sqlDb: any = null;

const SEED_SQL = `
CREATE TABLE employees (
  id INTEGER PRIMARY KEY,
  name TEXT,
  department TEXT,
  salary INTEGER,
  hire_date TEXT
);
INSERT INTO employees VALUES
  (1,'Alice','Engineering',95000,'2021-03-15'),
  (2,'Bob','Sales',62000,'2020-07-01'),
  (3,'Carol','Engineering',110000,'2019-11-20'),
  (4,'Dan','Marketing',58000,'2022-05-10'),
  (5,'Eve','Sales',71000,'2021-09-08'),
  (6,'Frank','Engineering',88000,'2023-01-22');

CREATE TABLE departments (
  name TEXT PRIMARY KEY,
  budget INTEGER
);
INSERT INTO departments VALUES
  ('Engineering',500000),
  ('Sales',300000),
  ('Marketing',200000);

CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer TEXT,
  amount INTEGER,
  order_date TEXT
);
INSERT INTO orders VALUES
  (1,'Acme',1200,'2024-01-05'),
  (2,'Globex',850,'2024-01-12'),
  (3,'Acme',430,'2024-02-03'),
  (4,'Initech',2100,'2024-02-18'),
  (5,'Globex',990,'2024-03-09');
`;

export async function getSql(): Promise<any> {
  if (!sqlPromise) {
    sqlPromise = (async () => {
      await loadScript(`${SQLJS_BASE}sql-wasm.js`);
      const SQL = await window.initSqlJs!({ locateFile: (f: string) => `${SQLJS_BASE}${f}` });
      sqlDb = new SQL.Database();
      sqlDb.exec(SEED_SQL);
      return SQL;
    })();
  }
  await sqlPromise;
  return sqlDb;
}

function formatSqlResults(results: any[]): string {
  if (!results.length) return "(query ok — no rows returned)";
  return results
    .map((r) => {
      const cols: string[] = r.columns;
      const rows: any[][] = r.values;
      const widths = cols.map((c, i) =>
        Math.max(c.length, ...rows.map((row) => String(row[i] ?? "").length)),
      );
      const pad = (s: any, w: number) => String(s ?? "").padEnd(w);
      const header = cols.map((c, i) => pad(c, widths[i])).join(" | ");
      const sep = widths.map((w) => "-".repeat(w)).join("-+-");
      const body = rows.map((row) => row.map((v, i) => pad(v, widths[i])).join(" | ")).join("\n");
      return `${header}\n${sep}\n${body}\n(${rows.length} row${rows.length === 1 ? "" : "s"})`;
    })
    .join("\n\n");
}

export async function runSql(code: string): Promise<string> {
  try {
    const db = await getSql();
    const results = db.exec(code);
    return formatSqlResults(results);
  } catch (e: any) {
    return `Error: ${e?.message ?? String(e)}`;
  }
}

export function canRun(language?: string): "python" | "sql" | null {
  const l = (language ?? "").toLowerCase();
  if (l === "python" || l === "pandas" || l === "numpy") return "python";
  if (l === "sql") return "sql";
  return null;
}
