## Remove 5 Quant "Coming Soon" Topics

### Files to edit

1. **`src/data/topics.ts`**
   - Remove the 5 `stub()` calls for:
     - `quant-prob` — Probability & Statistics
     - `quant-options` — Options & Derivatives
     - `quant-timeseries` — Time Series Analysis
     - `quant-python` — Python for Quant Finance
     - `quant-portfolio` — Portfolio Theory

2. **`src/lib/types.ts`**
   - Remove the 5 `quant-*` values from the `TopicId` union type.

3. **`src/routes/index.tsx`**
   - Remove the `quant` variable declaration (`topics.filter((t) => t.id.startsWith("quant-"))`).
   - Remove the entire "Quant track — coming soon" `<section>` block (lines 147-155) so no empty section or orphaned heading remains.
   - Optionally simplify `otherSoon` filter since `!t.id.startsWith("quant-")` becomes redundant but harmless.

### Layout impact
- The grid on `/cheatsheets` and the home page will automatically reorganize because the cards are simply gone from the `topics` array.
- No empty gaps: CSS grid `gap` handles remaining items.
- Existing modules (SQL, Python, Pandas, Excel, NumPy, Viz) are untouched.
- All other "coming soon" stubs (Statistics, Power BI, Cleaning, EDA, ML, Git, Warehouse) remain visible.
