# Add NumPy + Data Visualization modules

Two new deep modules slotted into the existing topic system. No redesign — reuses `Topic`, `TabContent`, `Section`, `SectionRenderer`, `CodeBlock`, search, bookmarks, progress, XP and quiz infrastructure already in place.

## Files

**New**
- `src/data/topics/numpy.ts` — full `Topic` export
- `src/data/topics/viz.ts` — full `Topic` export (Matplotlib + Seaborn + Plotly + Chart Types + Best Practices as tabs)

**Edited**
- `src/data/topics.ts` — replace the `numpy` and `viz` stubs with the real imports; drop `comingSoon` for both
- `src/data/quizzes.ts` — add ~6 questions each for `numpy` and `viz` so the existing quiz route works
- `src/data/assistant.ts` — add a few keyword entries (numpy, broadcasting, matplotlib, seaborn, chart) so the AI shell answers questions about the new content

No component, route, theme, or layout changes. New content automatically appears in:
- Cheatsheets index grid + filters
- Topic detail page (tabs, interview tab, use cases tab)
- ⌘K search (indexer reads from `topics`)
- Bookmarks, progress %, XP, skill radar, mission widget

## NumPy module shape

Tabs:
1. **Basics** — what/why NumPy, ndarray, first array (concept + code + callout)
2. **Array creation** — `np.array / zeros / ones / arange / linspace / random.*` (code blocks, each with output)
3. **Properties** — `shape, ndim, size, dtype, reshape` (table + code)
4. **Indexing & slicing** — single, multi-dim, boolean, fancy (4 code sections + tip callout)
5. **Operations** — arithmetic, broadcasting (with rules table), vectorization vs Python loops (code + timing note)
6. **Statistics** — mean/median/std/min/max/sum + axis (code + table of functions)
7. **Matrix ops** — `dot`, `@`, `T`, `matmul` (code + formula)
8. **Random module** — ints, floats, seed, distributions (code)
9. **Real-world** — student marks, monthly sales, temperature analysis (3 code sections with narrative)

Plus: 6 interview Q&A, 4 use cases.

## Data Visualization module shape

Tabs:
1. **Matplotlib** — intro + `plot, bar, scatter, hist, pie, subplots` (each: code + when-to-use callout + common-mistake callout + business use case line)
2. **Seaborn** — `lineplot, barplot, countplot, heatmap, pairplot, boxplot` (each: code + EDA/correlation note)
3. **Plotly** — interactive scatter, line, simple dashboard pattern (code)
4. **Chart types** — Bar, Line, Pie, Histogram, Heatmap, Scatter, Box (each as a `concept` section: purpose, best use, mistakes, insight example — rendered with callouts + tables)
5. **Best practices** — visualization principles (callouts: less ink, label axes, color accessibility, scale honesty)
6. **Choosing the right chart** — decision table (comparison / distribution / composition / relationship → chart) + mini EDA walkthrough (load → describe → hist → scatter → heatmap)
7. **Quick revision** — table of chart → one-line purpose + practice exercises as numbered callouts

Plus: 6 interview Q&A, 4 use cases.

## Content rules

- All code uses real, runnable snippets with `output` field populated where meaningful (renders in `CodeBlock`).
- Realistic sample data (student marks `[78, 82, 91, 67, 88]`, monthly sales, temperature arrays).
- Chart "previews" are described via ASCII / output text in code blocks — no new chart-rendering component (keeps scope to data only, matches current SectionRenderer capabilities).
- Difficulty: NumPy = `intermediate`, Viz = `beginner`.
- Icons stay as currently set (`Sigma`, `LineChart`).

## Out of scope
- New components, new routes, theme tweaks
- Live interactive charts (would require Recharts wiring per section — propose as v3 if wanted)
- Downloads / PDF export
