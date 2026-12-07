import { createServerFn } from "@tanstack/react-start";
import { orderSchema } from "./orders";

export type PublicMenuItem = { id: string; category_slug: string; name: string; description: string; price_kz: number | null; image_url: string | null; available: boolean };

export const getPublicMenu = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const [{ data: cats }, { data: methods }] = await Promise.all([
    supabaseAdmin.from("menu_categories").select("id,slug,visible").eq("visible", true),
    supabaseAdmin.from("payment_methods").select("key,name,instructions,details").eq("enabled", true).neq("key", "online").order("position"),
  ]);
  const slugById = new Map((cats ?? []).map((c) => [c.id, c.slug]));
  const { data: items } = await supabaseAdmin.from("menu_items")
    .select("id,category_id,name,description,price_kz,image_url,available,position")
    .eq("visible", true).order("position").order("name");
  const list: PublicMenuItem[] = (items ?? []).filter((i) => slugById.has(i.category_id)).map((i) => ({
    id: i.id, category_slug: slugById.get(i.category_id)!, name: i.name, description: i.description,
    price_kz: i.price_kz === null ? null : Number(i.price_kz), image_url: i.image_url, available: i.available,
  }));
  return { items: list, methods: methods ?? [] };
});

export const submitOrder = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => orderSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const ids = [...new Set(data.items.map((i) => i.id))];
    const { data: rows, error } = await supabaseAdmin.from("menu_items").select("id,name,price_kz,available,visible").in("id", ids);
    if (error) throw new Error("Não foi possível validar a encomenda. Tente novamente.");
    const byId = new Map((rows ?? []).map((r) => [r.id, r]));
    const lines = data.items.map((i) => {
      const r = byId.get(i.id);
      if (!r || !r.visible || !r.available || r.price_kz === null) throw new Error("Um dos produtos já não está disponível. Atualize o carrinho.");
      return { id: r.id, name: r.name, price: Number(r.price_kz), qty: i.qty };
    });
    const total = lines.reduce((s, l) => s + l.price * l.qty, 0);
    if (data.paymentMethod) {
      const { data: m } = await supabaseAdmin.from("payment_methods").select("key").eq("key", data.paymentMethod).eq("enabled", true).neq("key", "online").maybeSingle();
      if (!m) throw new Error("Forma de pagamento indisponível.");
    }
    const { data: row, error: insErr } = await supabaseAdmin.from("orders").insert({
      customer_name: data.name, phone: data.phone, mode: data.mode, address: data.mode === "entrega" ? data.address : "",
      notes: data.notes, items: lines, total_kz: total, payment_method: data.paymentMethod ?? null,
    }).select("id").single();
    if (insErr || !row) { console.error("Falha ao guardar encomenda:", insErr?.code); throw new Error("Não foi possível registar a encomenda. Tente novamente."); }
    return { id: row.id, lines, total };
  });
