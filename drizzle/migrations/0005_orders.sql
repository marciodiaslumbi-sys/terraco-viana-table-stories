ALTER TABLE public.menu_items ADD COLUMN IF NOT EXISTS available boolean NOT NULL DEFAULT true;

CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL CHECK (char_length(customer_name) BETWEEN 2 AND 80),
  phone text NOT NULL CHECK (char_length(phone) BETWEEN 6 AND 25),
  mode text NOT NULL DEFAULT 'levantamento' CHECK (mode IN ('levantamento','entrega')),
  address text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT '',
  items jsonb NOT NULL,
  total_kz numeric(12,2) NOT NULL CHECK (total_kz >= 0),
  payment_method text,
  status text NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente','confirmado','em_preparacao','pronto','concluido','cancelado')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE ON public.orders TO authenticated;
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff read orders" ON public.orders FOR SELECT TO authenticated USING (public.staff_level(auth.uid()) >= 1);
CREATE POLICY "Staff update orders" ON public.orders FOR UPDATE TO authenticated USING (public.staff_level(auth.uid()) >= 1) WITH CHECK (public.staff_level(auth.uid()) >= 1);
CREATE TRIGGER log_orders AFTER UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION public.log_activity();
CREATE INDEX ON public.orders(created_at DESC);