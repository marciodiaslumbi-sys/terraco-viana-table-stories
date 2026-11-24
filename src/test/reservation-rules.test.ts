import { describe, expect, it } from "vitest";
import { isWithinOpeningHours, isNotPastDate, reservationSchema } from "@/lib/reservation-schema";
import { reservationMessage, whatsappUrl } from "@/lib/whatsapp";

const valid = { name: "Ana Silva", phone: "+244 923 000 000", date: "2099-01-10", time: "20:00", guests: 4, notes: "" };

describe("Regras de reserva", () => {
  it("aceita horas dentro do horário 07h00–23h30", () => {
    expect(isWithinOpeningHours("07:00")).toBe(true);
    expect(isWithinOpeningHours("23:30")).toBe(true);
  });
  it("não impõe o horário comercial ainda não confirmado", () => {
    expect(isWithinOpeningHours("06:59")).toBe(true);
    expect(isWithinOpeningHours("23:45")).toBe(true);
  });
  it("rejeita horas que não existem", () => {
    expect(isWithinOpeningHours("24:00")).toBe(false);
    expect(isWithinOpeningHours("07:60")).toBe(false);
  });
  it("rejeita datas inexistentes e o dia anterior em Luanda", () => {
    expect(isNotPastDate("2026-02-30", new Date("2026-02-01T00:00:00Z"))).toBe(false);
    expect(isNotPastDate("2026-11-22", new Date("2026-11-22T23:30:00Z"))).toBe(false);
    expect(isNotPastDate("2026-11-23", new Date("2026-11-22T23:30:00Z"))).toBe(true);
  });
  it("exige dígitos reais no telefone", () => {
    expect(reservationSchema.safeParse({ ...valid, phone: "---------" }).success).toBe(false);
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
  it("a mensagem de WhatsApp inclui os dados preenchidos pelo cliente", () => {
    const msg = reservationMessage({ ...valid, notes: "Aniversário" });
    expect(msg).toContain("Nome: Ana Silva");
    expect(msg).toContain("Telefone: +244 923 000 000");
    expect(msg).toContain("Data: 10/01/2099");
    expect(msg).toContain("Hora: 20:00");
    expect(msg).toContain("Pessoas: 4");
    expect(msg).toContain("Observações: Aniversário");
  });
  it("omite as observações quando estão vazias", () => {
    expect(reservationMessage({ ...valid, notes: "  " })).not.toContain("Observações");
  });
});
