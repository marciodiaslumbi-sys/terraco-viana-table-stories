import { z } from "zod";
import { restaurant } from "@/content/site";

export const orderStatuses = {
  pendente: "Pendente", confirmado: "Confirmado", em_preparacao: "Em preparação",
  pronto: "Pronto", concluido: "Concluído", cancelado: "Cancelado",
} as const;
export const orderStatusSchema = z.enum(["pendente", "confirmado", "em_preparacao", "pronto", "concluido", "cancelado"]);
export type OrderStatus = z.infer<typeof orderStatusSchema>;

export const orderSchema = z.object({
  name: z.string().trim().min(2, "Indique o nome").max(80),
  phone: z.string().trim().regex(/^\+?[\d\s-]{9,20}$/, "Telefone inválido"),
  mode: z.enum(["levantamento", "entrega"]),
  address: z.string().trim().max(200).default(""),
  notes: z.string().trim().max(500).default(""),
  paymentMethod: z.string().max(40).optional(),
  items: z.array(z.object({ id: z.string().uuid(), qty: z.number().int().min(1).max(50) })).min(1, "O carrinho está vazio").max(40),
}).refine((o) => o.mode !== "entrega" || o.address.length >= 5, { message: "Indique a morada de entrega", path: ["address"] });
export type OrderInput = z.infer<typeof orderSchema>;

export type CartLine = { id: string; name: string; price: number; qty: number };

export function formatKz(v: number) {
  return `${new Intl.NumberFormat("pt-PT", { maximumFractionDigits: 2 }).format(v)} Kz`;
}
export function cartTotal(lines: CartLine[]) {
  return lines.reduce((s, l) => s + l.price * l.qty, 0);
}
export function orderMessage(o: { name: string; phone: string; mode: string; address?: string | undefined; notes?: string | undefined; payment?: string | undefined }, lines: CartLine[], ref?: string) {
  const out = [`Olá, ${restaurant.name}! Gostaria de fazer uma encomenda${ref ? ` (ref. ${ref.slice(0, 8)})` : ""}.`, ""];
  for (const l of lines) out.push(`• ${l.qty} × ${l.name} — ${formatKz(l.price * l.qty)}`);
  out.push("", `Total: ${formatKz(cartTotal(lines))}`, `Nome: ${o.name}`, `Telefone: ${o.phone}`, `Modo: ${o.mode === "entrega" ? "Entrega" : "Levantamento no restaurante"}`);
  if (o.mode === "entrega" && o.address) out.push(`Morada: ${o.address}`);
  if (o.payment) out.push(`Pagamento: ${o.payment}`);
  if (o.notes) out.push(`Observações: ${o.notes}`);
  return out.join("\n");
}
