import { z } from "zod";
import { restaurant } from "@/content/site";

export const MAX_GUESTS = 50;

function toMinutes(hhmm: string) {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** Hora dentro do horário publicado (abertura–fecho). */
export function isWithinOpeningHours(time: string) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return false;
  // Não impor um horário comercial que o proprietário ainda não confirmou.
  if (!restaurant.hours.confirmed) return true;
  const t = toMinutes(time);
  return t >= toMinutes(restaurant.hours.open) && t <= toMinutes(restaurant.hours.close);
}

export function restaurantToday(now: Date = new Date()) {
  return new Date(now.getTime() + 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** Data real de hoje ou futura, no fuso horário de Luanda (UTC+1). */
export function isNotPastDate(date: string, now: Date = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== date) return false;
  return date >= restaurantToday(now);
}

export const reservationSchema = z.object({
  name: z.string().trim().min(2, "Indique o seu nome.").max(100, "Nome demasiado longo."),
  phone: z
    .string()
    .trim()
    .min(9, "Indique um telefone válido.")
    .max(20, "Telefone demasiado longo.")
    .regex(/^[+\d\s()-]+$/, "Use apenas números, espaços e o sinal +.")
    .refine((value) => value.replace(/\D/g, "").length >= 9, "Indique pelo menos 9 dígitos no telefone."),
  date: z.string().refine((v) => isNotPastDate(v), "Escolha uma data a partir de hoje."),
  time: z
    .string()
    .refine(
      (v) => isWithinOpeningHours(v),
      restaurant.hours.confirmed ? `Escolha uma hora entre ${restaurant.hours.open} e ${restaurant.hours.close}.` : "Indique uma hora válida.",
    ),
  guests: z.coerce
    .number()
    .int("Número de pessoas inválido.")
    .min(1, "Mínimo 1 pessoa.")
    .max(MAX_GUESTS, `Para mais de ${MAX_GUESTS} pessoas, contacte-nos diretamente.`),
  notes: z.string().trim().max(500, "Máximo 500 caracteres.").optional().or(z.literal("")),
});

export type ReservationInput = z.infer<typeof reservationSchema>;
