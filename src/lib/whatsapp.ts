import { restaurant } from "@/content/site";

export function whatsappUrl(message?: string, number: string = restaurant.whatsapp.number) {
  const digits = number.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export type ReservationMessageInput = {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  notes?: string | undefined;
};

export function formatDatePt(iso: string) {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}/${m}/${y}` : iso;
}

export function reservationMessage(r: ReservationMessageInput) {
  const lines = [
    `Olá, ${restaurant.name}! Gostaria de reservar uma mesa.`,
    ``,
    `Nome: ${r.name}`,
    `Telefone: ${r.phone}`,
    `Data: ${formatDatePt(r.date)}`,
    `Hora: ${r.time}`,
    `Pessoas: ${r.guests}`,
  ];
  if (r.notes && r.notes.trim()) lines.push(`Observações: ${r.notes.trim()}`);
  return lines.join("\n");
}
