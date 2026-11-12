import { describe, expect, it } from "vitest";
import { isWithinOpeningHours, reservationSchema } from "@/lib/reservation-schema";
import { whatsappUrl } from "@/lib/whatsapp";

const valid = { name: "Ana Silva", phone: "+244 923 000 000", date: "2099-01-10", time: "20:00", guests: 4, notes: "" };

describe("Regras de reserva", () => {
  it("aceita horas dentro do horário 07h00–23h30", () => {
    expect(isWithinOpeningHours("07:00")).toBe(true);
    expect(isWithinOpeningHours("23:30")).toBe(true);
  });
  it("rejeita horas fora do horário", () => {
    expect(isWithinOpeningHours("06:59")).toBe(false);
    expect(isWithinOpeningHours("23:45")).toBe(false);
  });
  it("exige pelo menos 1 pessoa", () => {
    expect(reservationSchema.safeParse({ ...valid, guests: 0 }).success).toBe(false);
  });
  it("rejeita datas passadas", () => {
    expect(reservationSchema.safeParse({ ...valid, date: "2020-01-01" }).success).toBe(false);
  });
  it("aceita um pedido válido", () => {
    expect(reservationSchema.safeParse(valid).success).toBe(true);
  });
  it("o WhatsApp usa o número publicado +244 923 313 703", () => {
    expect(whatsappUrl()).toBe("https://wa.me/244923313703");
  });
});
