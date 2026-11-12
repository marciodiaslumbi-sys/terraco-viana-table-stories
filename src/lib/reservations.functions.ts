import { createServerFn } from "@tanstack/react-start";
import { reservationSchema } from "./reservation-schema";

export const submitReservation = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => reservationSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("reservation_requests")
      .insert({
        name: data.name,
        phone: data.phone,
        reservation_date: data.date,
        reservation_time: data.time,
        guests: data.guests,
        notes: data.notes ? data.notes : null,
      })
      .select("id")
      .single();

    if (error || !row) {
      console.error("Falha ao guardar reserva:", error);
      throw new Error("Não foi possível registar o pedido. Tente novamente ou contacte-nos por WhatsApp.");
    }
    return { id: row.id };
  });
