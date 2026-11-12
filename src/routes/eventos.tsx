import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, Building2, Cake, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { events, images, restaurant } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

const icons = { cake: Cake, briefcase: Briefcase, sparkles: Sparkles, building: Building2 } as const;

export const Route = createFileRoute("/eventos")({
  head: () => ({
    meta: [
      { title: "Eventos — Restaurante Terraço, Viana" },
      { name: "description", content: "Aniversários, reuniões, celebrações e eventos empresariais no Restaurante Terraço, em Viana, Luanda." },
      { property: "og:title", content: "Eventos no Restaurante Terraço" },
      { property: "og:description", content: "Aniversários, reuniões, celebrações e eventos empresariais." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventosPage,
});

function EventosPage() {
  return (
    <>
      <PageHero eyebrow="Eventos" title={events.title} text={events.intro} image={images.eventos} />
      <section className="mx-auto max-w-6xl px-6 py-20">
        {!events.confirmed ? (
          <p className="mb-10 rounded-lg border border-dashed border-primary/40 px-4 py-3 text-center text-xs text-muted-foreground">
            Serviços de eventos a confirmar com o restaurante.
          </p>
        ) : null}
        <div className="grid gap-6 sm:grid-cols-2">
          {events.services.map((s, i) => {
            const Icon = icons[s.icon as keyof typeof icons];
            return (
              <Reveal key={s.title} delay={i * 90} className="rounded-2xl border border-border bg-card p-8 transition-colors hover:border-primary/60">
                <Icon className="h-8 w-8 text-primary" />
                <h2 className="mt-5 text-3xl">{s.title}</h2>
                <p className="mt-3 text-muted-foreground">{s.text}</p>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild variant="whatsapp" size="xl">
            <a href={whatsappUrl(`Olá, ${restaurant.name}! Gostaria de pedir informações sobre a organização de um evento.`)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="h-4 w-4" /> Pedir orçamento
            </a>
          </Button>
          <Button asChild variant="goldOutline" size="xl"><Link to="/contactos">Contactos</Link></Button>
        </div>
      </section>
    </>
  );
}
