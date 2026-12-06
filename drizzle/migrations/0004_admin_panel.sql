CREATE TABLE public.staff_profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  display_name text NOT NULL DEFAULT '',
  active boolean NOT NULL DEFAULT true,
  can_update_reservations boolean NOT NULL DEFAULT false,
  can_edit_menu boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.staff_profiles TO authenticated;
GRANT ALL ON public.staff_profiles TO service_role;
ALTER TABLE public.staff_profiles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.staff_level(_uid uuid) RETURNS int
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE WHEN EXISTS (SELECT 1 FROM staff_profiles p WHERE p.user_id = _uid AND NOT p.active) THEN 0 ELSE
    COALESCE((SELECT max(CASE role WHEN 'owner' THEN 4 WHEN 'admin' THEN 3 WHEN 'manager' THEN 2 WHEN 'staff' THEN 1 ELSE 0 END) FROM user_roles WHERE user_id = _uid), 0) END
$$;
CREATE OR REPLACE FUNCTION public.can_update_reservations(_uid uuid) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT staff_level(_uid) >= 2 OR (staff_level(_uid) = 1 AND EXISTS (SELECT 1 FROM staff_profiles WHERE user_id = _uid AND can_update_reservations))
$$;
CREATE OR REPLACE FUNCTION public.can_edit_menu(_uid uuid) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT staff_level(_uid) >= 3 OR (staff_level(_uid) = 2 AND EXISTS (SELECT 1 FROM staff_profiles WHERE user_id = _uid AND can_edit_menu))
$$;
REVOKE EXECUTE ON FUNCTION public.staff_level(uuid), public.can_update_reservations(uuid), public.can_edit_menu(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.staff_level(uuid), public.can_update_reservations(uuid), public.can_edit_menu(uuid) TO authenticated, service_role;

CREATE POLICY "Own profile or managers read" ON public.staff_profiles FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.staff_level(auth.uid()) >= 2);
CREATE POLICY "Managers read roles" ON public.user_roles FOR SELECT TO authenticated
  USING (public.staff_level(auth.uid()) >= 2);

DROP POLICY IF EXISTS "Owner reads reservations" ON public.reservation_requests;
DROP POLICY IF EXISTS "Owner updates reservation status" ON public.reservation_requests;
CREATE POLICY "Staff read reservations" ON public.reservation_requests FOR SELECT TO authenticated
  USING (public.staff_level(auth.uid()) >= 1);
CREATE POLICY "Authorized staff update reservations" ON public.reservation_requests FOR UPDATE TO authenticated
  USING (public.can_update_reservations(auth.uid())) WITH CHECK (public.can_update_reservations(auth.uid()));

CREATE TABLE public.menu_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  kind text NOT NULL DEFAULT 'prato' CHECK (kind IN ('prato','bebida')),
  image_url text,
  position int NOT NULL DEFAULT 0,
  visible boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.menu_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES public.menu_categories(id) ON DELETE CASCADE,
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  description text NOT NULL DEFAULT '',
  price_kz numeric(12,2) CHECK (price_kz IS NULL OR price_kz >= 0),
  image_url text,
  position int NOT NULL DEFAULT 0,
  visible boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON public.menu_items(category_id);
GRANT SELECT ON public.menu_categories, public.menu_items TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.menu_categories, public.menu_items TO authenticated;
GRANT ALL ON public.menu_categories, public.menu_items TO service_role;
ALTER TABLE public.menu_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.menu_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads visible categories" ON public.menu_categories FOR SELECT TO anon USING (visible);
CREATE POLICY "Signed-in read categories" ON public.menu_categories FOR SELECT TO authenticated USING (visible OR public.staff_level(auth.uid()) >= 1);
CREATE POLICY "Editors insert categories" ON public.menu_categories FOR INSERT TO authenticated WITH CHECK (public.can_edit_menu(auth.uid()));
CREATE POLICY "Editors update categories" ON public.menu_categories FOR UPDATE TO authenticated USING (public.can_edit_menu(auth.uid())) WITH CHECK (public.can_edit_menu(auth.uid()));
CREATE POLICY "Admins delete categories" ON public.menu_categories FOR DELETE TO authenticated USING (public.staff_level(auth.uid()) >= 3);
CREATE POLICY "Public reads visible items" ON public.menu_items FOR SELECT TO anon USING (visible AND EXISTS (SELECT 1 FROM public.menu_categories c WHERE c.id = category_id AND c.visible));
CREATE POLICY "Signed-in read items" ON public.menu_items FOR SELECT TO authenticated USING ((visible AND EXISTS (SELECT 1 FROM public.menu_categories c WHERE c.id = category_id AND c.visible)) OR public.staff_level(auth.uid()) >= 1);
CREATE POLICY "Editors insert items" ON public.menu_items FOR INSERT TO authenticated WITH CHECK (public.can_edit_menu(auth.uid()));
CREATE POLICY "Editors update items" ON public.menu_items FOR UPDATE TO authenticated USING (public.can_edit_menu(auth.uid())) WITH CHECK (public.can_edit_menu(auth.uid()));
CREATE POLICY "Editors delete items" ON public.menu_items FOR DELETE TO authenticated USING (public.can_edit_menu(auth.uid()));
INSERT INTO public.menu_categories (slug, title, description, kind, position) VALUES
 ('angolanos','Pratos angolanos','Categoria provisória — disponibilidade a confirmar.','prato',1),
 ('portugueses','Pratos portugueses','Categoria provisória — disponibilidade a confirmar.','prato',2),
 ('churrasco','Churrasco','Categoria provisória — disponibilidade a confirmar.','prato',3),
 ('buffet','Buffet','Categoria provisória — disponibilidade a confirmar.','prato',4),
 ('sobremesas','Sobremesas','Categoria provisória — disponibilidade a confirmar.','prato',5),
 ('bebidas','Bebidas','Categoria provisória — disponibilidade a confirmar.','bebida',6)
ON CONFLICT (slug) DO NOTHING;

CREATE TABLE public.payment_methods (
  key text PRIMARY KEY,
  name text NOT NULL,
  enabled boolean NOT NULL DEFAULT false,
  instructions text NOT NULL DEFAULT '',
  details text NOT NULL DEFAULT '',
  position int NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.payment_methods TO anon;
GRANT SELECT, UPDATE ON public.payment_methods TO authenticated;
GRANT ALL ON public.payment_methods TO service_role;
ALTER TABLE public.payment_methods ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads enabled methods" ON public.payment_methods FOR SELECT TO anon USING (enabled AND key <> 'online');
CREATE POLICY "Signed-in read methods" ON public.payment_methods FOR SELECT TO authenticated USING ((enabled AND key <> 'online') OR public.staff_level(auth.uid()) >= 1);
CREATE POLICY "Owner configures methods" ON public.payment_methods FOR UPDATE TO authenticated USING (public.staff_level(auth.uid()) >= 4) WITH CHECK (public.staff_level(auth.uid()) >= 4 AND (key <> 'online' OR NOT enabled));
INSERT INTO public.payment_methods (key, name, position) VALUES
 ('multicaixa','Multicaixa Express',1),('transferencia','Transferência bancária',2),('tpa','TPA',3),('dinheiro','Pagamento em dinheiro',4),('online','Pagamento online',5)
ON CONFLICT (key) DO NOTHING;

CREATE TABLE public.payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reservation_id uuid REFERENCES public.reservation_requests(id) ON DELETE SET NULL,
  method_key text NOT NULL REFERENCES public.payment_methods(key),
  amount_kz numeric(12,2) NOT NULL CHECK (amount_kz > 0),
  status text NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente','confirmado','recusado','cancelado')),
  reference text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT '',
  created_by uuid DEFAULT auth.uid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.payments TO authenticated;
GRANT ALL ON public.payments TO service_role;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Managers read payments" ON public.payments FOR SELECT TO authenticated USING (public.staff_level(auth.uid()) >= 2);
CREATE POLICY "Admins record payments" ON public.payments FOR INSERT TO authenticated WITH CHECK (public.staff_level(auth.uid()) >= 3 AND method_key <> 'online');
CREATE POLICY "Admins update payments" ON public.payments FOR UPDATE TO authenticated USING (public.staff_level(auth.uid()) >= 3) WITH CHECK (public.staff_level(auth.uid()) >= 3 AND method_key <> 'online');

CREATE TABLE public.activity_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  user_email text,
  action text NOT NULL,
  entity text NOT NULL,
  entity_id text,
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON public.activity_log(created_at DESC);
GRANT SELECT ON public.activity_log TO authenticated;
GRANT ALL ON public.activity_log TO service_role;
ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Managers read activity" ON public.activity_log FOR SELECT TO authenticated USING (public.staff_level(auth.uid()) >= 2);

CREATE OR REPLACE FUNCTION public.log_activity() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE changed jsonb := '{}'::jsonb; k text; rid text;
BEGIN
  IF TG_OP = 'UPDATE' THEN
    FOR k IN SELECT key FROM jsonb_each(to_jsonb(NEW)) LOOP
      IF k NOT IN ('updated_at','name','phone','notes','details','instructions') AND to_jsonb(NEW)->k IS DISTINCT FROM to_jsonb(OLD)->k THEN
        changed := changed || jsonb_build_object(k, to_jsonb(NEW)->k);
      ELSIF k IN ('name','phone','notes','details','instructions') AND to_jsonb(NEW)->k IS DISTINCT FROM to_jsonb(OLD)->k THEN
        changed := changed || jsonb_build_object(k, 'alterado');
      END IF;
    END LOOP;
    rid := COALESCE(to_jsonb(NEW)->>'id', to_jsonb(NEW)->>'key');
  ELSIF TG_OP = 'INSERT' THEN rid := COALESCE(to_jsonb(NEW)->>'id', to_jsonb(NEW)->>'key');
  ELSE rid := COALESCE(to_jsonb(OLD)->>'id', to_jsonb(OLD)->>'key'); END IF;
  IF auth.uid() IS NOT NULL THEN
    INSERT INTO activity_log(user_id, user_email, action, entity, entity_id, details)
    VALUES (auth.uid(), auth.jwt()->>'email', lower(TG_OP), TG_TABLE_NAME, rid, changed);
  END IF;
  RETURN COALESCE(NEW, OLD);
END $$;
REVOKE EXECUTE ON FUNCTION public.log_activity() FROM public, anon, authenticated;
CREATE TRIGGER log_reservations AFTER UPDATE ON public.reservation_requests FOR EACH ROW EXECUTE FUNCTION public.log_activity();
CREATE TRIGGER log_categories AFTER INSERT OR UPDATE OR DELETE ON public.menu_categories FOR EACH ROW EXECUTE FUNCTION public.log_activity();
CREATE TRIGGER log_items AFTER INSERT OR UPDATE OR DELETE ON public.menu_items FOR EACH ROW EXECUTE FUNCTION public.log_activity();
CREATE TRIGGER log_methods AFTER UPDATE ON public.payment_methods FOR EACH ROW EXECUTE FUNCTION public.log_activity();
CREATE TRIGGER log_payments AFTER INSERT OR UPDATE ON public.payments FOR EACH ROW EXECUTE FUNCTION public.log_activity();

CREATE POLICY "Menu editors upload photos" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'menu-photos' AND public.can_edit_menu(auth.uid()));
CREATE POLICY "Menu editors update photos" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'menu-photos' AND public.can_edit_menu(auth.uid()));
CREATE POLICY "Menu editors delete photos" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'menu-photos' AND public.can_edit_menu(auth.uid()));