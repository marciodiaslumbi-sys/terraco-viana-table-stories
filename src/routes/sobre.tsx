import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { about, images } from "@/content/site";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre nós — Restaurante Terraço, Viana" },
      { name: "description", content: "Conheça o Restaurante Terraço em Viana, Luanda: o nosso conceito, o ambiente e a experiência à mesa." },
      { property: "og:title", content: "Sobre o Restaurante Terraço" },
      { property: "og:description", content: "O conceito, o ambiente e a experiência gastronómica do Terraço, em Viana." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SobrePage,
});

function SobrePage() {
  return (
    <>
      <PageHero eyebrow="Sobre nós" title="O Terraço" text="Um lugar para receber, partilhar e celebrar em Viana." image={images.interior} />

      <section className="mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-2 md:py-32">
        <Reveal>
          <SectionHeading align="left" eyebrow="A nossa história" title={about.title} />
          {about.provisional ? (
            <p className="mt-6 rounded-lg border border-dashed border-primary/40 px-4 py-3 text-xs text-muted-foreground">
              Texto de apresentação provisório — a substituir pela história confirmada pelo restaurante.
            </p>
          ) : null}
        </Reveal>
        <Reveal delay={120} className="space-y-5 text-lg leading-relaxed text-foreground/85">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
      </section>

      <section className="border-y border-border bg-card/50 py-24">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-3">
          {about.pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className="rounded-2xl border border-border bg-background p-8">
              <p className="font-display text-5xl text-primary">0{i + 1}</p>
              <h3 className="mt-4 text-3xl">{p.title}</h3>
              <p className="mt-3 text-muted-foreground">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:py-32">
        <Reveal className="grid grid-cols-2 gap-4">
          <img src={images.hero} alt="Esplanada ao anoitecer" loading="lazy" className="aspect-[3/4] w-full rounded-xl object-cover" />
          <img src={images.cozinha} alt="Cozinha" loading="lazy" className="mt-10 aspect-[3/4] w-full rounded-xl object-cover" />
        </Reveal>
        <Reveal delay={120}>
          <SectionHeading align="left" eyebrow="Ambiente & experiência" title="Sem pressa, à boa maneira" text="Seja ao pequeno-almoço, num almoço de trabalho ou num jantar entre amigos, o Terraço é um espaço para estar bem — com uma cozinha generosa e um serviço próximo." />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild variant="gold" size="xl">
              <Link to="/reservas">Reservar mesa</Link>
            </Button>
            <Button asChild variant="goldOutline" size="xl">
              <Link to="/galeria">Ver galeria</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
