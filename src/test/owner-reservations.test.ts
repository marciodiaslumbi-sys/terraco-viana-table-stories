import { describe, expect, it } from "vitest";
import { canManageReservations, statusSchema } from "@/lib/owner-reservations";

describe("Privacidade das reservas", () => {
  it("visitantes e contas sem autorização não podem gerir reservas", () => {
    expect(canManageReservations([])).toBe(false);
    expect(canManageReservations(["user"])).toBe(false);
  });
  it("só a função protegida de proprietário permite gerir reservas", () => {
    expect(canManageReservations(["admin"])).toBe(true);
  });
  it("permite apenas os quatro estados de reserva definidos", () => {
    for (const status of ["pendente", "confirmada", "cancelada", "concluida"]) expect(statusSchema.safeParse(status).success).toBe(true);
    expect(statusSchema.safeParse("aprovada-publicamente").success).toBe(false);
  });
});