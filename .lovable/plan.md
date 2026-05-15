# Data Analyst Pocket Cheat Sheet — v1 Plan

A mobile-first, premium-feeling SaaS-style learning app. Local storage only, no auth, no Downloads module. Four content modules built deep: **SQL, Python, Pandas, Excel**. Other topics (NumPy, Statistics, Power BI, etc.) appear as "Coming soon" cards so the architecture is ready but we don't ship empty pages.

## What ships in v1

**Modules built:**
1. Home Dashboard
2. Cheat Sheets (SQL, Python, Pandas, Excel — full content; others teaser cards)
3. Interview Preparation (questions for the 4 core topics)
4. Quiz Mode (MCQ, topic-filtered, scored)
5. Favorites / Bookmarks
6. Progress Tracker
7. Daily Tip + Question of the Day (on Home)

**Skipped / deferred:** Download Library, Mini Projects, Resume & Career, SQL Playground, Excel Formula Finder, Python Snippet Generator. Nav placeholders only where useful.

## Pages & routes

```
/                      Home dashboard
/cheatsheets           Grid of all topics (filter + search)
/cheatsheets/$topic    Topic page with tabs (sql, python, pandas, excel)
/interview             Interview prep hub
/interview/$topic      Q&A with expand/collapse
/quiz                  Quiz topic picker
/quiz/$topic           Active quiz session
/favorites             All bookmarked items
/progress              Stats, streak, badges, completion
```

Each route is a separate file under `src/routes/` with its own `head()` metadata for SEO.

## Topic page structure

Sticky header (title, difficulty, est. time, bookmark, progress) + tabs:
`Basics · Functions · Examples · Shortcuts · Practice · Interview · Use Cases`

Content rendered from typed TS data files in `src/data/topics/{sql,python,pandas,excel}.ts`. Sections include:
- Concept blocks with prose
- Code blocks with syntax highlighting (Shiki) + copy button
- Reference tables (e.g., Excel shortcuts, SQL operators)
- Real-world example callouts

Marking a section read updates progress in localStorage.

## Global features

- **Search** (Cmd/Ctrl+K) — fuzzy search across topics, sections, functions, snippets, interview Qs. Implemented client-side over the data files.
- **Bookmarks** — heart icon anywhere; favorites page groups by type.
- **Progress** — per-topic % complete, total sections read, quiz scores, daily streak.
- **Dark/light mode** — toggle in header, persisted, smooth transition.
- **Copy buttons** — on every code block / formula.

## Quiz system

- Question bank in `src/data/quizzes/` per topic.
- Session: 10 questions, instant feedback after each, explanation shown.
- Final score saved; best score per topic surfaces on Home.

## Layout & nav

- Desktop: collapsible left sidebar + top bar with search and theme toggle.
- Mobile: bottom tab bar (Home, Sheets, Quiz, Saved, Me) + slide-in menu.
- Cards: rounded-2xl, soft shadows, subtle gradient borders on hover.

## Design direction (no rendered comparison — going straight to build)

- Clean modern SaaS, indigo/violet primary with neutral grays.
- Typography: Inter for UI, JetBrains Mono for code.
- Tokens added to `src/styles.css` (oklch): primary, primary-glow, gradient-primary, shadow-elegant, plus difficulty colors (beginner/intermediate/advanced).
- Motion: fade-in, scale-in on cards; smooth tab transitions; hover-lift on topic cards.

## Technical notes

- TanStack Start file-based routes; one file per page.
- State: lightweight Zustand store for bookmarks/progress/streak, persisted to localStorage.
- Search: Fuse.js over a flattened content index built at module load.
- Syntax highlighting: `shiki` (or `react-syntax-highlighter` if shiki bundle is too heavy for the worker).
- No backend, no Cloud, no auth.
- Folder layout:
  ```
  src/
    routes/         (pages)
    components/     (TopicCard, CodeBlock, Tabs, SearchPalette, BottomNav, Sidebar, ...)
    data/topics/    (sql.ts, python.ts, pandas.ts, excel.ts, _stubs.ts)
    data/quizzes/   (per-topic question banks)
    data/tips.ts    (daily tips + QOTD)
    store/          (bookmarks, progress, theme)
    lib/search.ts   (fuse index builder)
  ```

## Out of scope (v1)

Downloads, PDF/PNG export, Mini Projects, Resume/Career, SQL Playground, Excel Formula Finder, Python Snippet Generator, accounts, cloud sync, NumPy/Statistics/Power BI/ML/Git/Warehousing deep content (teaser cards only).

Approve to start building.
