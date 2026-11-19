import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { PendingBadge } from "@/components/site/pending-badge";
import { ReserveCta } from "@/components/site/reserve-cta";
import { about, events, images, menuCategories, restaurant } from "@/content/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Restaurante Terraço — Cozinha angolana e portuguesa em Viana, Luanda" },
      { name: "description", content: "Bem-vindo ao Restaurante Terraço, em Viana, Luanda. Pratos angolanos e portugueses, churrasco, buffet e reservas de mesa." },
      { property: "og:title", content: "Restaurante Terraço — Viana, Luanda" },
      { property: "og:description", content: "Pratos angolanos e portugueses, churrasco e buffet. Reserve a sua mesa no Terraço." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          name: restaurant.name,
          servesCuisine: ["Angolana", "Portuguesa", "Churrasco"],
          telephone: restaurant.phone.tel,
          address: {
            "@type": "PostalAddress",
            streetAddress: restaurant.address.street,
            addressLocality: restaurant.address.area,
            addressRegion: restaurant.address.city,
            addressCountry: "AO",
          },
          hasMap: restaurant.mapsUrl,
          acceptsReservations: true,
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[90svh] items-center overflow-hidden md:min-h-[100svh]">
        <img
          src={images.hero}
          alt="Esplanada do restaurante iluminada ao anoitecer"
          width={1920}
          height={1088}
          fetchPriority="high"
          className="animate-hero-zoom absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="bg-hero-overlay absolute inset-0 -z-10" />
        <div className="mx-auto w-full max-w-6xl px-6 pt-24 text-center">
          <p className="eyebrow animate-fade-up">Viana · Luanda · Angola</p>
          <h1 className="animate-fade-up mt-6 text-7xl leading-none md:text-[9rem]" style={{ animationDelay: "120ms" }}>
            <span className="text-gradient-gold">Terraço</span>
          </h1>
          <p
            className="animate-fade-up mx-auto mt-6 max-w-xl font-display text-2xl italic text-foreground/90 md:text-3xl"
            style={{ animationDelay: "240ms" }}
          >
            {restaurant.tagline}
          </p>
          <div
            className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: "360ms" }}
          >
            <Button asChild variant="gold" size="xl" className="w-full sm:w-auto">
              <Link to="/reservas">Reservar mesa</Link>
            </Button>
            <Button asChild variant="goldOutline" size="xl" className="w-full sm:w-auto">
              <Link to="/menu">Ver o menu</Link>
            </Button>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 hidden border-t border-border bg-background/60 backdrop-blur-md md:block">
          <div className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-border px-6 text-sm">
            <InfoItem icon={<MapPin className="h-4 w-4" />} label="Morada" value={`${restaurant.address.street}, ${restaurant.address.area}`} />
            <InfoItem icon={<Clock className="h-4 w-4" />} label="Horário" value={restaurant.hours.display} pending={!restaurant.hours.confirmed} />
            <InfoItem icon={<Phone className="h-4 w-4" />} label="Telefone" value={restaurant.phone.display} href={`tel:${restaurant.phone.tel}`} pending={!restaurant.phone.confirmed} />
          </div>
        </div>
      </section>

      {/* Informações rápidas — telemóvel e tablet (no computador aparecem sobre a imagem) */}
      <section className="border-b border-border bg-card md:hidden" aria-label="Informações do restaurante">
        <div className="mx-auto grid max-w-6xl divide-y divide-border px-2 text-sm">
          <InfoItem icon={<MapPin className="h-4 w-4" />} label="Morada" value={`${restaurant.address.street}, ${restaurant.address.area}`} href={restaurant.mapsUrl} external />
          <InfoItem icon={<Clock className="h-4 w-4" />} label="Horário" value={restaurant.hours.display} pending={!restaurant.hours.confirmed} />
          <InfoItem icon={<Phone className="h-4 w-4" />} label="Telefone" value={restaurant.phone.display} href={`tel:${restaurant.phone.tel}`} pending={!restaurant.phone.confirmed} />
        </div>
      </section>

      {/* Sobre */}
      <section className="section-pad mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2 md:gap-14">
        <Reveal className="relative">
          <img src={images.interior} alt="Sala do restaurante" width={1024} height={1280} loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover shadow-elegant" />
          <img src={images.cozinha} alt="Empratamento na cozinha" width={1024} height={1280} loading="lazy" className="absolute -bottom-10 -right-4 hidden aspect-[4/5] w-2/5 rounded-xl border-4 border-background object-cover shadow-gold md:block" />
        </Reveal>
        <Reveal delay={120}>
          <SectionHeading align="left" eyebrow="Sobre nós" title={about.title} text={about.paragraphs[0]} />
          <p className="mt-4 leading-relaxed text-muted-foreground">{about.paragraphs[1]}</p>
          <Button asChild variant="link" className="mt-6 px-0 text-sm uppercase tracking-[0.2em]">
            <Link to="/sobre">
              Conhecer o Terraço <ArrowRight />
            </Link>
          </Button>
        </Reveal>
      </section>

      {/* Menu categorias */}
      <section className="section-pad border-y border-border bg-card/50">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionHeading eyebrow="Menu gastronómico" title="Da brasa à sobremesa" text="Seis caminhos para descobrir a nossa cozinha." />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
            {menuCategories.map((c, i) => (
              <Reveal key={c.id} delay={(i % 3) * 90}>
                <Link
                  to="/menu"
                  hash={c.id}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-xl"
                >
                  <img src={c.image} alt={c.title} width={1024} height={1024} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="bg-card-overlay absolute inset-0" />
                  <div className="absolute inset-x-0 bottom-0 p-4 md:p-6">
                    <h3 className="text-2xl md:text-3xl">{c.title}</h3>
                    <p className="mt-1 hidden text-sm text-foreground/75 md:block">{c.description}</p>
                    <span className="mt-3 inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.22em] text-primary">
                      Ver <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section className="section-pad mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading eyebrow="Galeria" title="Ambiente & sabores" />
        </Reveal>
        <div className="mt-12">
          <GalleryGrid limit={6} showFilters={false} />
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="goldOutline" size="xl">
            <Link to="/galeria">Ver galeria completa</Link>
          </Button>
        </div>
      </section>

      {/* Eventos */}
      <section className="section-pad relative isolate overflow-hidden">
        <img src={images.eventos} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-background/80" />
        <Reveal className="mx-auto max-w-3xl px-6 text-center">
          <p className="eyebrow">Eventos</p>
          <h2 className="mt-4 text-4xl md:text-6xl">{events.title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-foreground/80">{events.intro}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {events.services.map((s) => (
              <span key={s.title} className="rounded-full border border-primary/40 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-foreground/90">
                {s.title}
              </span>
            ))}
          </div>
          <Button asChild variant="gold" size="xl" className="mt-8">
            <Link to="/eventos">Planear um evento</Link>
          </Button>
        </Reveal>
      </section>

      {/* CTA */}
      <ReserveCta />
    </>
  );
}

function InfoItem({ icon, label, value, href, pending, external }: { icon: React.ReactNode; label: string; value: string; href?: string; pending?: boolean; external?: boolean }) {
  const content = (
    <>
      <span className="shrink-0 text-primary">{icon}</span>
      <span className="min-w-0">
        <span className="block text-[0.6rem] uppercase tracking-[0.25em] text-muted-foreground">{label}</span>
        <span className="text-foreground">{value}</span>
        <PendingBadge show={!!pending} />
      </span>
    </>
  );
  return href ? (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-3 px-4 py-4 transition-colors hover:text-primary md:px-6 md:py-5">{content}</a>
  ) : (
    <div className="flex items-center gap-3 px-4 py-4 md:px-6 md:py-5">{content}</div>
  );
}
