# Project Architecture Decisions

- **Auth is additive, not gating.** Keep all learning routes public; optional sign-in enables account-scoped progress backup through the browser client and RLS, never route guards. Why: local-first learning must work without an account.
- **Session state flows through `src/hooks/use-auth.ts`.** Components read the user from this hook (backed by `supabase.auth.getUser()` + `onAuthStateChange`); `src/routes/__root.tsx` holds the single router-invalidating `onAuthStateChange` subscriber. Do not add competing auth listeners.
- **Never edit auto-generated integration files:** `src/integrations/supabase/*` and `src/integrations/lovable/*`.
- **Progress sync has one owner.** Mount `useProgressSync` once with the existing Topbar auth hook; isolate guest and account caches, validate snapshots and merge achievements idempotently before uploading to `learning_progress`. Why: avoid duplicate XP, extra auth listeners and account-to-account data leakage.
