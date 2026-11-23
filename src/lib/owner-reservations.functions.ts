import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { ownerFilterSchema, statusSchema } from "./owner-reservations";

export const listOwnerReservations = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => ownerFilterSchema.parse(input))
  .handler(async ({ data, context }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    const { data: authorized, error: roleError } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (roleError) throw new Error("Não foi possível verificar a autorização. Tente novamente.");
    if (!authorized) return { authorized: false, requests: [], count: 0 };
    let query = context.supabase.from("reservation_requests")
      .select("id,name,phone,reservation_date,reservation_time,guests,notes,status,created_at,updated_at", { count: "exact" })
      .order("created_at", { ascending: false }).order("id");
    if (data.status !== "todas") query = query.eq("status", data.status);
    if (data.date) query = query.eq("reservation_date", data.date);
    // Escape filter operators and wildcards; the search is never raw query syntax.
    const search = data.search.replace(/[^\p{L}\p{N}\s+()-]/gu, "").trim();
    if (search) query = query.or(`name.ilike.%${search}%,phone.ilike.%${search}%`);
    const { data: requests, count, error } = await query.range(data.page * 25, data.page * 25 + 24);
    if (error) throw new Error("Não foi possível carregar os pedidos de reserva.");
    return { authorized: true, requests: requests ?? [], count: count ?? 0 };
  });

export const updateOwnerReservation = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid(), status: statusSchema, previousStatus: statusSchema }).parse(input))
  .handler(async ({ data, context }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    const { data: authorized, error: roleError } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (roleError || !authorized) throw new Error("Sem autorização para alterar reservas.");
    const { data: row, error } = await context.supabase.from("reservation_requests")
      .update({ status: data.status }).eq("id", data.id).eq("status", data.previousStatus).select("id,status").maybeSingle();
    if (error) throw new Error("Não foi possível guardar o estado.");
    if (!row) throw new Error("Este pedido foi alterado entretanto. Atualize a lista e tente novamente.");
    return row;
  });