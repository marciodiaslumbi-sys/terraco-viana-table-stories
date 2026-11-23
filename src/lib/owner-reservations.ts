import { z } from "zod";

export const reservationStatuses = { pendente: "Pendente", confirmada: "Confirmada", cancelada: "Cancelada", concluida: "Concluída" } as const;
export const statusSchema = z.enum(["pendente", "confirmada", "cancelada", "concluida"]);
export type ReservationStatus = z.infer<typeof statusSchema>;
export const ownerFilterSchema = z.object({
  status: z.union([statusSchema, z.literal("todas")]).default("todas"),
  search: z.string().trim().max(100).default(""),
  date: z.string().regex(/^$|^\d{4}-\d{2}-\d{2}$/).default(""),
  page: z.number().int().min(0).default(0),
});
export type OwnerFilter = z.infer<typeof ownerFilterSchema>;
export const initialOwnerFilter: OwnerFilter = { status: "todas", search: "", date: "", page: 0 };
export function canManageReservations(roles: readonly string[]) { return roles.includes("admin"); }