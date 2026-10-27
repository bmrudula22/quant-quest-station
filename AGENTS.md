# Project Architecture Decisions

- **Auth is additive, not gating.** The app is fully public; Google sign-in (Lovable managed OAuth via `@/integrations/lovable`) is optional. Do not add `_authenticated` route guards or redirect visitors to `/auth` — sign-in state only drives the Topbar affordance (avatar + sign out) and the `/auth` page. Why: learners can use the app without an account; progress stays in localStorage.
- **Session state flows through `src/hooks/use-auth.ts`.** Components read the user from this hook (backed by `supabase.auth.getUser()` + `onAuthStateChange`); `src/routes/__root.tsx` holds the single router-invalidating `onAuthStateChange` subscriber. Do not add competing auth listeners.
- **Never edit auto-generated integration files:** `src/integrations/supabase/*` and `src/integrations/lovable/*`.
