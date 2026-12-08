import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const roleSchema = z.enum(["admin", "manager", "staff"]);

async function requireOwner(ctx: { supabase: any; userId: string }) {
  const { data, error } = await ctx.supabase.rpc("staff_level", { _uid: ctx.userId });
  if (error || (data ?? 0) < 4) throw new Error("Apenas o proprietário pode gerir contas.");
}

export const getMyAccess = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    const { data } = await context.supabase.rpc("staff_level", { _uid: context.userId });
    const { data: p } = await context.supabase.from("staff_profiles").select("can_edit_menu,can_update_reservations").eq("user_id", context.userId).maybeSingle();
    const level = data ?? 0;
    return { level, canEditMenu: level >= 3 || (level === 2 && !!p?.can_edit_menu) };
  });

export const listStaff = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    await requireOwner(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const [{ data: profiles }, { data: roles }] = await Promise.all([
      supabaseAdmin.from("staff_profiles").select("*").order("created_at"),
      supabaseAdmin.from("user_roles").select("user_id,role"),
    ]);
    return (profiles ?? []).map((p) => ({ ...p, roles: (roles ?? []).filter((r) => r.user_id === p.user_id).map((r) => r.role as string) }));
  });

export const createStaff = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ email: z.string().trim().email().max(120), displayName: z.string().trim().min(1).max(80), password: z.string().min(10).max(72), role: roleSchema }).parse(d))
  .handler(async ({ data, context }) => {
    await requireOwner(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: created, error } = await supabaseAdmin.auth.admin.createUser({ email: data.email, password: data.password, email_confirm: true });
    if (error || !created.user) throw new Error("Não foi possível criar a conta (o email pode já existir ou a palavra-passe é fraca).");
    const uid = created.user.id;
    await supabaseAdmin.from("staff_profiles").insert({ user_id: uid, email: data.email, display_name: data.displayName });
    await supabaseAdmin.from("user_roles").insert({ user_id: uid, role: data.role });
    await supabaseAdmin.from("activity_log").insert({ user_id: context.userId, action: "insert", entity: "staff", entity_id: uid, details: { role: data.role, email: data.email } });
    return { id: uid };
  });

export const updateStaff = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ userId: z.string().uuid(), role: roleSchema.optional(), active: z.boolean().optional(), canEditMenu: z.boolean().optional(), canUpdateReservations: z.boolean().optional() }).parse(d))
  .handler(async ({ data, context }) => {
    await requireOwner(context);
    if (data.userId === context.userId) throw new Error("Não pode alterar a sua própria conta de proprietário.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: target } = await supabaseAdmin.from("user_roles").select("role").eq("user_id", data.userId);
    if ((target ?? []).some((r) => r.role === "owner")) throw new Error("A conta do proprietário não pode ser alterada aqui.");
    const patch: { active?: boolean; can_edit_menu?: boolean; can_update_reservations?: boolean } = {};
    if (data.active !== undefined) patch.active = data.active;
    if (data.canEditMenu !== undefined) patch.can_edit_menu = data.canEditMenu;
    if (data.canUpdateReservations !== undefined) patch.can_update_reservations = data.canUpdateReservations;
    if (Object.keys(patch).length) await supabaseAdmin.from("staff_profiles").update(patch).eq("user_id", data.userId);
    if (data.role) {
      await supabaseAdmin.from("user_roles").delete().eq("user_id", data.userId).neq("role", "owner");
      await supabaseAdmin.from("user_roles").insert({ user_id: data.userId, role: data.role });
    }
    if (data.active === false) await supabaseAdmin.auth.admin.signOut?.(data.userId).catch?.(() => {});
    await supabaseAdmin.from("activity_log").insert({ user_id: context.userId, action: "update", entity: "staff", entity_id: data.userId, details: { ...patch, ...(data.role ? { role: data.role } : {}) } });
    return { ok: true };
  });
