CREATE TABLE public.reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name text NOT NULL CHECK (char_length(author_name) BETWEEN 2 AND 60),
  rating integer NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment text NOT NULL CHECK (char_length(comment) BETWEEN 10 AND 800),
  status text NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente','aprovada','rejeitada')),
  moderated_by uuid,
  moderated_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.reviews TO anon;
GRANT SELECT, UPDATE ON public.reviews TO authenticated;
GRANT ALL ON public.reviews TO service_role;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads approved reviews" ON public.reviews FOR SELECT TO anon USING (status = 'aprovada');
CREATE POLICY "Signed-in read reviews" ON public.reviews FOR SELECT TO authenticated USING (status = 'aprovada' OR staff_level(auth.uid()) >= 2);
CREATE POLICY "Managers moderate reviews" ON public.reviews FOR UPDATE TO authenticated USING (staff_level(auth.uid()) >= 2) WITH CHECK (staff_level(auth.uid()) >= 2);
CREATE INDEX reviews_status_created_idx ON public.reviews (status, created_at DESC);
CREATE TRIGGER reviews_log AFTER UPDATE ON public.reviews FOR EACH ROW EXECUTE FUNCTION public.log_activity();