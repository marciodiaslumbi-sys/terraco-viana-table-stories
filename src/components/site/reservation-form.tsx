import { useMemo, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { restaurant } from "@/content/site";
import { MAX_GUESTS, reservationSchema } from "@/lib/reservation-schema";
import { submitReservation } from "@/lib/reservations.functions";
import { reservationMessage, whatsappUrl, formatDatePt } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./whatsapp-icon";

type FormState = { name: string; phone: string; date: string; time: string; guests: string; notes: string };
const empty: FormState = { name: "", phone: "", date: "", time: "", guests: "2", notes: "" };

function todayIso() {
  const d = new Date();
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
}

export function ReservationForm() {
  const send = useServerFn(submitReservation);
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<FormState | null>(null);
  const minDate = useMemo(() => todayIso(), []);

  const set = (k: keyof FormState) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const parsed = () => reservationSchema.safeParse({ ...form, guests: form.guests });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const result = parsed();
    if (!result.success) {
      const fe: Partial<Record<keyof FormState, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FormState;
        if (!fe[key]) fe[key] = issue.message;
      }
      setErrors(fe);
      return;
    }
    setSubmitting(true);
    try {
      await send({ data: result.data });
      setDone(form);
      setForm(empty);
    } catch (err) {
      toast.error(
        err instanceof Error && err.message
          ? err.message
          : "Não foi possível enviar o pedido. Tente novamente ou use o WhatsApp.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  function sendWhatsApp() {
    const result = parsed();
    if (!result.success) {
      onSubmit(new Event("submit") as unknown as FormEvent);
      return;
    }
    window.open(whatsappUrl(reservationMessage(result.data)), "_blank", "noopener,noreferrer");
  }

  if (done) {
    const msg = reservationMessage({ ...done, guests: Number(done.guests) });
    return (
      <div className="animate-fade-up rounded-2xl border border-primary/40 bg-card p-8 text-center shadow-gold md:p-12">
        <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
        <h3 className="mt-6 text-4xl">Pedido recebido</h3>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          Obrigado, {done.name.split(" ")[0]}. Recebemos o seu pedido para {done.guests}{" "}
          {Number(done.guests) === 1 ? "pessoa" : "pessoas"} no dia {formatDatePt(done.date)} às {done.time}. A reserva
          fica confirmada quando o restaurante o contactar.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild variant="whatsapp" size="xl">
            <a href={whatsappUrl(msg)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="h-4 w-4" /> Enviar também por WhatsApp
            </a>
          </Button>
          <Button variant="goldOutline" size="xl" onClick={() => setDone(null)}>
            Novo pedido
          </Button>
        </div>
      </div>
    );
  }

  const field = "h-12 rounded-lg border-input bg-background/60 text-base focus-visible:ring-primary";
  const err = (k: keyof FormState) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-2 text-sm text-destructive">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-card p-6 shadow-elegant md:p-10">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="md:col-span-2">
          <Label htmlFor="name" className="eyebrow text-[0.65rem]">Nome</Label>
          <Input id="name" autoComplete="name" value={form.name} onChange={set("name")} placeholder="O seu nome" className={`mt-2 ${field}`} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} maxLength={100} />
          {err("name")}
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="phone" className="eyebrow text-[0.65rem]">Telefone</Label>
          <Input id="phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} placeholder="+244 9XX XXX XXX" className={`mt-2 ${field}`} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} maxLength={20} />
          {err("phone")}
        </div>
        <div>
          <Label htmlFor="date" className="eyebrow text-[0.65rem]">Data</Label>
          <Input id="date" type="date" min={minDate} value={form.date} onChange={set("date")} className={`mt-2 ${field} [color-scheme:dark]`} aria-invalid={!!errors.date} aria-describedby={errors.date ? "date-error" : undefined} />
          {err("date")}
        </div>
        <div>
          <Label htmlFor="time" className="eyebrow text-[0.65rem]">Hora</Label>
          <Input id="time" type="time" min={restaurant.hours.open} max={restaurant.hours.close} step={900} value={form.time} onChange={set("time")} className={`mt-2 ${field} [color-scheme:dark]`} aria-invalid={!!errors.time} aria-describedby={errors.time ? "time-error" : undefined} />
          {err("time")}
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="guests" className="eyebrow text-[0.65rem]">Número de pessoas</Label>
          <Input id="guests" type="number" inputMode="numeric" min={1} max={MAX_GUESTS} value={form.guests} onChange={set("guests")} className={`mt-2 ${field}`} aria-invalid={!!errors.guests} aria-describedby={errors.guests ? "guests-error" : undefined} />
          {err("guests")}
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="notes" className="eyebrow text-[0.65rem]">Observações (opcional)</Label>
          <Textarea id="notes" value={form.notes} onChange={set("notes")} placeholder="Aniversário, cadeira de bebé, preferência de mesa…" className="mt-2 min-h-24 rounded-lg border-input bg-background/60 text-base" maxLength={500} />
          {err("notes")}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button type="submit" variant="gold" size="xl" disabled={submitting} className="flex-1">
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {submitting ? "A enviar…" : "Pedir reserva"}
        </Button>
        <Button type="button" variant="whatsapp" size="xl" onClick={sendWhatsApp} className="flex-1">
          <WhatsAppIcon className="h-4 w-4" /> Reservar por WhatsApp
        </Button>
      </div>
      <p className="mt-5 text-center text-xs text-muted-foreground">
        O pedido fica sujeito a confirmação pelo restaurante. Horário publicado: {restaurant.hours.display}.
      </p>
    </form>
  );
}
