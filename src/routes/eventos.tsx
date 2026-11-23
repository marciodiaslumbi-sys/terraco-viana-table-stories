import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, Building2, Cake, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PhotoPanel } from "@/components/site/photo-panel";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { events, images, restaurant } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

const icons = { cake: Cake, briefcase: Briefcase, sparkles: Sparkles, building: Building2 } as const;

export const Route = createFileRoute("/eventos")({
  head: () => ({
    meta: [
      { title: "Eventos — Restaurante Terraço, Viana" },
      { name: "description", content: "Informações sobre eventos no Restaurante Terraço em Viana. Disponibilidade e condições a confirmar." },
      { property: "og:title", content: "Eventos no Restaurante Terraço" },
      { property: "og:description", content: "Disponibilidade e serviços de eventos a confirmar com o restaurante." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventosPage,
});

const eventMessage = `Olá, ${restaurant.name}! Gostaria de pedir informações sobre a organização de um evento.`;

function EventosPage() {
  return (
    <>
      <PageHero eyebrow="Eventos" title={events.title} text={events.intro} image={images.eventos}>
        {!events.confirmed ? (
          <p className="inline-block rounded-full border border-dashed border-primary/50 bg-background/50 px-4 py-1.5 text-xs text-foreground/80 backdrop-blur-sm">
            Serviços de eventos a confirmar com o restaurante.
          </p>
        ) : null}
      </PageHero>

      {/* Serviços */}
      <section className="section-pad mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading eyebrow="Disponibilidade" title="Serviços de eventos" />
        </Reveal>
        {!events.confirmed ? <p className="mt-6 text-muted-foreground">Nenhum serviço de eventos foi ainda confirmado. As opções, capacidades e condições serão publicadas após validação pelo proprietário.</p> : null}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-4 lg:gap-5">
          {events.services.map((s, i) => {
            const Icon = icons[s.icon as keyof typeof icons];
            return (
              <Reveal key={s.title} delay={i * 90} className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/60 md:p-7">
                <Icon className="h-7 w-7 text-primary" />
                <h2 className="mt-4 text-2xl md:text-3xl">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Como funciona */}
      <section className="section-pad border-y border-border bg-card/50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2 md:gap-14">
          <Reveal>
            <PhotoPanel src={images.interior} alt="Eventos no Terraço" className="aspect-[4/3] rounded-lg" />
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading align="left" eyebrow="Como funciona" title="Do interesse à confirmação" />
            <ol className="mt-8 space-y-6">
              {events.steps.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span className="font-display text-4xl leading-none text-primary">0{i + 1}</span>
                  <div className="min-w-0">
                    <h3 className="text-2xl">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Chamada final */}
      <section className="section-pad mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <p className="eyebrow">Planear um evento</p>
          <h2 className="mt-4 text-4xl md:text-5xl">Envie o seu interesse</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Indique a data e as observações no pedido. A organização de eventos depende de confirmação pelo restaurante.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            {restaurant.whatsapp.confirmed ? <Button asChild variant="whatsapp" size="xl">
              <a href={whatsappUrl(eventMessage)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-4 w-4" /> Pedir orçamento
              </a>
            </Button> : null}
            <Button asChild variant="gold" size="xl">
              <Link to="/reservas">Reservar mesa</Link>
            </Button>
            <Button asChild variant="goldOutline" size="xl">
              <Link to="/contactos">Contactos</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
