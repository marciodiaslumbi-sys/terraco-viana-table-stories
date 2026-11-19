import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { fullAddress } from "@/content/site";
import { Reveal } from "./reveal";

/** Chamada final para reservar, usada no fim das páginas. */
export function ReserveCta({
  eyebrow = "Reservas",
  title = "A sua mesa espera por si",
  text = fullAddress,
  secondary = { to: "/contactos", label: "Como chegar" },
}: {
  eyebrow?: string;
  title?: string;
  text?: string;
  secondary?: { to: "/contactos" | "/menu" | "/galeria" | "/eventos"; label: string };
}) {
  return (
    <section className="section-pad mx-auto max-w-6xl px-6">
      <Reveal className="grid items-center gap-8 rounded-3xl border border-border bg-card p-7 md:grid-cols-[1.4fr_1fr] md:gap-10 md:p-14">
        <div className="min-w-0">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-4 text-4xl md:text-5xl">{title}</h2>
          <p className="mt-4 text-muted-foreground">{text}</p>
        </div>
        <div className="flex flex-col gap-3">
          <Button asChild variant="gold" size="xl">
            <Link to="/reservas">Reservar mesa</Link>
          </Button>
          <Button asChild variant="goldOutline" size="xl">
            <Link to={secondary.to}>{secondary.label}</Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
