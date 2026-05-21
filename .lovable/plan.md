
# V2 Plan — Premium Learning Platform Upgrade

Keep the existing light indigo/violet design system. Add new features as additive layers on top of the current architecture (Zustand + localStorage, TanStack Start routes, existing topic data).

## What's new in V2

### 1. AI Learning Assistant (UI shell, scripted)
- Floating action button (bottom-right on desktop, above bottom nav on mobile)
- Slide-in chat panel (`Sheet` from right) with conversation UI
- Scripted Q&A: keyword-matched responses pulled from a curated `src/data/assistant.ts` knowledge base (covers SQL joins, Python basics, Pandas merges, Excel lookups, quant intro, "how do I use this app", etc.)
- Falls back to "I don't know that yet — try searching cheat sheets" with a quick link
- Suggested prompt chips on first open
- Conversation persisted to localStorage (current session only, clearable)

### 2. XP & Gamification Layer
Extend the existing `progress` store:
- XP awarded for: reading a section (+10), completing a topic (+50), passing a quiz (+5/correct), maintaining streak (+20 daily bonus)
- Level system (Level = floor(sqrt(XP/100)) + 1)
- Level-up toast with confetti-style animation
- XP bar in topbar + on `/progress` page
- Badges: First Section, 7-Day Streak, Quiz Master (90%+), Topic Champion, Night Owl
- Badge gallery on `/progress`

### 3. Sticky Sidebar Upgrade
Current sidebar becomes:
- Sticky on desktop (already is) with collapse toggle persisted
- Active route indicator with smooth animated pill (layoutId-style via CSS)
- Mini progress dots per topic in sidebar (% read)
- "Continue learning" pinned section at bottom

### 4. Enhanced Search & Filters
- Global ⌘K palette already exists — add filters: topic, difficulty, content type (concept/code/interview/quiz)
- New `/cheatsheets` page filters: difficulty chips, "show bookmarked only", sort (recommended / alphabetical / progress)
- Recent searches saved to localStorage

### 5. Quant Teaser Modules
Add to `src/data/topics.ts` as `comingSoon: true`:
- Probability & Statistics for Quants
- Options & Derivatives
- Time Series Analysis
- Python for Quant Finance
- Portfolio Theory
Teaser cards link to a "Notify me" toggle (saved locally) and a short preview of what's coming.

### 6. Interactive Dashboard Polish
Home page upgrades:
- Animated XP/level card replacing static streak card
- "Today's mission" widget — suggests next section based on progress
- Activity heatmap (last 30 days from `progress.history`)
- Skill radar chart (Recharts) — % complete across SQL/Python/Pandas/Excel
- Recently viewed gets carousel on mobile

### 7. Mobile & Animation Polish
- Bottom nav: spring animation on tab switch, active tab haptic-style scale
- Page transitions: fade + slide via `framer-motion`
- Card hover-lift already present — add tilt on featured cards
- Skeleton loaders for any async-feeling state
- Pull-to-refresh feel on mobile home (visual only)
- Reduce-motion media query respected throughout

### 8. UX Speed & Cleanup
- Lazy-load heavy routes via dynamic imports
- Memoize topic cards and search index
- Prefetch on Link hover (TanStack built-in)
- Replace any remaining hardcoded colors with tokens

## Out of scope
- Login/auth (confirmed: local only)
- Real AI/LLM (confirmed: scripted shell only)
- Downloads (deferred)
- Deep quant content (teasers only)
- Theme change (keeping light indigo/violet — NOT switching to slate-950 dark terminal)

## File changes (high level)

**New:**
- `src/components/AssistantFAB.tsx`, `src/components/AssistantPanel.tsx`
- `src/data/assistant.ts` (scripted KB + matcher)
- `src/components/XPBar.tsx`, `src/components/LevelBadge.tsx`, `src/components/BadgeCard.tsx`
- `src/components/ActivityHeatmap.tsx`, `src/components/SkillRadar.tsx`
- `src/components/MissionWidget.tsx`
- `src/data/badges.ts`
- `src/lib/xp.ts` (XP math + level helpers)

**Edited:**
- `src/store/progress.ts` — add XP, history (date map), badges, awardXP()
- `src/routes/__root.tsx` — mount AssistantFAB
- `src/routes/index.tsx` — new widgets
- `src/routes/progress.tsx` — XP, badges, heatmap, radar
- `src/routes/cheatsheets.index.tsx` — filter bar
- `src/components/layout/Sidebar.tsx` — progress dots, continue learning
- `src/components/SearchPalette.tsx` — filter chips
- `src/data/topics.ts` — quant teaser entries

**Dependencies to add:**
- `framer-motion` (animations)
- `recharts` (already in shadcn chart, verify)

## Note on design direction
You asked for the slate-950 dark terminal aesthetic, but also said "keep current light theme" when I asked. I'm proceeding with the **current light indigo/violet theme**. If you actually want the dark terminal redesign, reply "go dark" before I start and I'll swap the design tokens in `src/styles.css` instead.
