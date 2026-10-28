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
CREATE TABLE customers (
  id INTEGER PRIMARY KEY,
  name TEXT,
  first_name TEXT,
  last_name TEXT,
  email TEXT,
  country TEXT,
  lifetime_value INTEGER,
  created_at TEXT,
  deleted_at TEXT
);
INSERT INTO customers VALUES
  (1,'Ravi Kumar','Ravi','Kumar','ravi.kumar@gmail.com','IN',4200,'2023-01-10',NULL),
  (2,'Priya Sharma','Priya','Sharma','priya.sharma@gmail.com','IN',3100,'2023-02-14',NULL),
  (3,'John Smith','John','Smith','john.smith@gmail.com','US',5600,'2024-01-05',NULL),
  (4,'Emma Brown','Emma','Brown','emma.brown@outlook.com','UK',1200,'2024-03-22',NULL),
  (5,'Lucas Silva','Lucas','Silva','lucas.silva@gmail.com','BR',900,'2024-05-30',NULL),
  (6,'Sarah Wilson','Sarah','Wilson','sarah.wilson@gmail.com','US',1500,'2024-06-18',NULL),
  (7,'Aarav Patel','Aarav','Patel','aarav.patel@yahoo.com','IN',2300,'2023-11-02',NULL),
  (8,'Mia Chen','Mia','Chen','mia.chen@gmail.com','US',800,'2024-08-09',NULL),
  (9,'Omar Hassan','Omar','Hassan','omar.hassan@gmail.com','AE',300,'2024-09-12',NULL),
  (10,'Nina Roy','Nina','Roy','nina.roy@gmail.com','IN',700,'2025-01-15',NULL),
  (11,'Grace Lee','Grace','Lee','grace.lee@gmail.com','CA',1800,'2024-02-01',NULL),
  (12,'Tom Jones','Tom','Jones','tom.jones@protonmail.com','UK',500,'2024-07-07','2025-01-01');

CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER,
  total INTEGER,
  status TEXT,
  order_date TEXT
);
INSERT INTO orders VALUES
  (1,1,120,'shipped','2024-01-05'),
  (2,3,850,'shipped','2024-01-12'),
  (3,1,430,'shipped','2024-02-03'),
  (4,5,210,'pending','2024-02-18'),
  (5,3,990,'shipped','2024-03-09'),
  (6,8,45,'pending','2024-04-02'),
  (7,2,660,'shipped','2024-04-15'),
  (8,4,180,'returned','2024-05-21'),
  (9,7,320,'shipped','2024-06-11'),
  (10,2,1150,'shipped','2024-07-19'),
  (11,6,740,'shipped','2024-08-25'),
  (12,9,290,'pending','2024-09-03'),
  (13,10,90,'shipped','2024-10-14'),
  (14,11,510,'shipped','2024-11-08'),
  (15,3,270,'shipped','2024-12-02');

CREATE TABLE order_items (
  id INTEGER PRIMARY KEY,
  order_id INTEGER,
  product_id INTEGER,
  quantity INTEGER,
  price INTEGER
);
INSERT INTO order_items VALUES
  (1,1,201,2,60),
  (2,1,205,1,120),
  (3,2,210,1,850),
  (4,3,201,1,430),
  (5,4,215,1,210),
  (6,5,210,1,990),
  (7,6,220,3,15),
  (8,7,205,2,330),
  (9,8,230,1,180),
  (10,9,240,2,160),
  (11,10,210,1,1150),
  (12,11,201,2,370),
  (13,12,215,1,290),
  (14,13,220,6,15),
  (15,14,205,1,510),
  (16,15,240,1,270);

CREATE TABLE employees (
  id INTEGER PRIMARY KEY,
  name TEXT,
  department TEXT,
  salary INTEGER,
  hire_date TEXT,
  manager_id INTEGER
);
INSERT INTO employees VALUES
  (1,'Alice','Engineering',95000,'2021-03-15',NULL),
  (2,'Bob','Sales',62000,'2020-07-01',4),
  (3,'Carol','Engineering',110000,'2019-11-20',NULL),
  (4,'Dan','Marketing',58000,'2022-05-10',3),
  (5,'Eve','Sales',71000,'2021-09-08',4),
  (6,'Frank','Engineering',88000,'2023-01-22',1);

CREATE TABLE departments (
  name TEXT PRIMARY KEY,
  budget INTEGER
);
INSERT INTO departments VALUES
  ('Engineering',500000),
  ('Sales',300000),
  ('Marketing',200000);

CREATE TABLE daily_sales (
  order_date TEXT PRIMARY KEY,
  daily_revenue INTEGER
);
INSERT INTO daily_sales VALUES
  ('2024-01-01',420),
  ('2024-01-02',380),
  ('2024-01-03',510),
  ('2024-01-04',260),
  ('2024-01-05',340),
  ('2024-01-06',610);

CREATE TABLE monthly_revenue (
  month TEXT PRIMARY KEY,
  revenue INTEGER
);
INSERT INTO monthly_revenue VALUES
  ('2024-01',12000),
  ('2024-02',13500),
  ('2024-03',11800),
  ('2024-04',14200),
  ('2024-05',12900),
  ('2024-06',15100);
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
