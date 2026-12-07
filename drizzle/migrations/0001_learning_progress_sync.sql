CREATE TABLE public.learning_progress (user_id uuid PRIMARY KEY, snapshot jsonb NOT NULL DEFAULT '{}'::jsonb, updated_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT, INSERT, UPDATE, DELETE ON public.learning_progress TO authenticated;
GRANT ALL ON public.learning_progress TO service_role;
ALTER TABLE public.learning_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own progress read" ON public.learning_progress FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);
CREATE POLICY "Own progress insert" ON public.learning_progress FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Own progress update" ON public.learning_progress FOR UPDATE TO authenticated USING ((select auth.uid()) = user_id) WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Own progress delete" ON public.learning_progress FOR DELETE TO authenticated USING ((select auth.uid()) = user_id);