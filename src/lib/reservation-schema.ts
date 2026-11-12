import { z } from "zod";
import { restaurant } from "@/content/site";

export const MAX_GUESTS = 50;

function toMinutes(hhmm: string) {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** Hora dentro do horário publicado (abertura–fecho). */
export function isWithinOpeningHours(time: string) {
  if (!/^\d{2}:\d{2}$/.test(time)) return false;
  const t = toMinutes(time);
  return t >= toMinutes(restaurant.hours.open) && t <= toMinutes(restaurant.hours.close);
}

/** Data de hoje ou futura (tolerância de 1 dia para diferenças de fuso horário). */
export function isNotPastDate(date: string, now: Date = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const d = new Date(`${date}T23:59:59Z`).getTime();
  if (Number.isNaN(d)) return false;
  return d >= now.getTime() - 24 * 60 * 60 * 1000;
}

export const reservationSchema = z.object({
  name: z.string().trim().min(2, "Indique o seu nome.").max(100, "Nome demasiado longo."),
  phone: z
    .string()
    .trim()
    .min(9, "Indique um telefone válido.")
    .max(20, "Telefone demasiado longo.")
    .regex(/^[+\d\s()-]+$/, "Use apenas números, espaços e o sinal +."),
  date: z.string().refine((v) => isNotPastDate(v), "Escolha uma data a partir de hoje."),
  time: z
    .string()
    .refine(
      (v) => isWithinOpeningHours(v),
      `Escolha uma hora entre ${restaurant.hours.open} e ${restaurant.hours.close}.`,
    ),
  guests: z.coerce
    .number()
    .int("Número de pessoas inválido.")
    .min(1, "Mínimo 1 pessoa.")
    .max(MAX_GUESTS, `Para mais de ${MAX_GUESTS} pessoas, contacte-nos diretamente.`),
  notes: z.string().trim().max(500, "Máximo 500 caracteres.").optional().or(z.literal("")),
});

export type ReservationInput = z.infer<typeof reservationSchema>;
