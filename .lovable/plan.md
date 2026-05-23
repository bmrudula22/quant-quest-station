## Goal
Add a minimal, clean, mobile-responsive Feedback section at the end of the platform where users can submit suggestions, report issues, share learning feedback, and request new topics.

## Implementation Plan

### 1. Feedback Store (`src/store/feedback.ts`)
- Create a Zustand store with `persist` middleware (follows the same pattern as `src/store/progress.ts`).
- Stores feedback entries locally in the browser.
- Each entry contains: `id`, `type`, `name`, `email`, `message`, `createdAt`.
- Exposes `addFeedback(entry)` and `submissions` array.

### 2. Feedback Form Component (`src/components/FeedbackForm.tsx`)
- Reusable, self-contained form component.
- Uses existing shadcn/ui primitives: `Select`, `Input`, `Textarea`, `Button`, `Label`.
- Fields:
  - **Feedback type** — required select (Suggestion, Bug Report, Learning Feedback, New Topic Request)
  - **Name** — optional text input
  - **Email** — optional email input
  - **Message** — required textarea, 10–1000 characters
- Client-side validation before submit.
- On submit: save to the feedback store, show a success toast via `sonner`, reset the form.

### 3. Feedback Route (`src/routes/feedback.tsx`)
- New TanStack Start route at `/feedback`.
- Page layout consistent with other pages: `max-w-2xl mx-auto`, `px-4 lg:px-8 py-6 lg:py-8`.
- Head meta: title "Feedback — Data Analyst Pocket Cheat Sheet".
- Renders `<FeedbackForm />` plus a short intro paragraph.
- Optional: display the user’s recent submissions below the form (read from the feedback store).

### 4. Home Page Teaser (`src/routes/index.tsx`)
- Append a compact "We value your feedback" section at the bottom of the home page, above the closing container.
- Styled as a rounded card with a brief description and a link button to `/feedback`.
- Uses existing design tokens (card border, background, shadow, gradient accent).

### 5. Navigation Updates
- **Sidebar** (`src/components/layout/Sidebar.tsx`): add a "Feedback" nav item with a `MessageSquare` icon between existing items, linking to `/feedback`.
- **BottomNav** (`src/components/layout/BottomNav.tsx`): keep the current 5-item layout to preserve mobile spacing; mobile users can reach Feedback via the home-page teaser.

### Design Notes
- No new colors or custom CSS — reuse the existing semantic token system from `src/styles.css`.
- Form inputs use the standard shadcn border/radius/focus styles already defined.
- Responsive: form stacks vertically on mobile, max-width container on desktop.
- All existing modules (NumPy, Viz, SQL, Python, Pandas, Excel) remain untouched.