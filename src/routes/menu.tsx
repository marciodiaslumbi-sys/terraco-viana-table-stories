import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PhotoPanel } from "@/components/site/photo-panel";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { images, menuCategories, restaurant } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Restaurante Terraço, Viana" },
      { name: "description", content: "Carta do Restaurante Terraço em Viana. Categorias provisórias; pratos, disponibilidade e preços a confirmar." },
      { property: "og:title", content: "Menu gastronómico — Restaurante Terraço" },
      { property: "og:description", content: "Pratos e preços a publicar após confirmação pelo restaurante." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <>
      <PageHero eyebrow="Menu gastronómico" title="À mesa no Terraço" text="Pratos e preços serão publicados após confirmação pelo restaurante." image={images.churrasco} />
      <MenuCategoryNav />
      <div className="mx-auto max-w-6xl space-y-16 px-6 py-14 md:space-y-24 md:py-20">
        {menuCategories.map((c) => (
          <section key={c.id} id={c.id} className="grid scroll-mt-12 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-10">
            <Reveal>
              <PhotoPanel src={c.image} alt={c.title} className="aspect-[16/9] rounded-lg md:aspect-[4/3]" />
            </Reveal>
            <Reveal delay={100}>
              <h2 className="text-4xl md:text-5xl">{c.title}</h2>
              <div className="gold-rule mt-5" />
              <p className="mt-4 text-muted-foreground md:mt-5">{c.description}</p>
              {c.items.length > 0 ? (
                <ul className="mt-8 space-y-6">
                  {c.items.map((it) => (
                    <li key={it.name} className="flex gap-4 border-b border-border pb-6">
                      {it.image ? <img src={it.image} alt={it.name} loading="lazy" className="h-20 w-20 shrink-0 rounded-lg object-cover" /> : null}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-4">
                          <h3 className="text-2xl">{it.name}</h3>
                          {it.price ? <span className="font-display text-xl text-primary">{it.price}</span> : null}
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">{it.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-6 rounded-xl border border-dashed border-primary/40 p-5 md:mt-8 md:p-6">
                  <div className="flex gap-4">
                    <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground sm:flex">
                      <ImageIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-display text-2xl">Pratos a confirmar</p>
                      <p className="mt-1 text-sm text-muted-foreground">Os pratos, descrições e preços desta categoria serão publicados após confirmação pelo restaurante.</p>
                    </div>
                  </div>
                  {restaurant.whatsapp.confirmed ? <Button asChild variant="whatsapp" size="sm" className="mt-5 rounded-full px-5">
                    <a href={whatsappUrl(`Olá, ${restaurant.name}! Gostaria de conhecer as opções de ${c.title.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon className="h-4 w-4" /> Pedir informações
                    </a>
                  </Button> : null}
                </div>
              )}
            </Reveal>
          </section>
        ))}
        <div className="text-center">
          <Button asChild variant="gold" size="xl"><Link to="/reservas">Reservar mesa</Link></Button>
        </div>
      </div>
    </>
  );
}

/** Barra de categorias fixa: destaca a categoria visível e mantém-na à vista ao deslizar. */
function MenuCategoryNav() {
  const [active, setActive] = useState<string>(menuCategories[0]?.id ?? "");
  const scroller = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sections = menuCategories
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const chip = scroller.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    const box = scroller.current;
    if (!chip || !box) return;
    box.scrollTo({ left: chip.offsetLeft - box.clientWidth / 2 + chip.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav className="sticky top-[68px] z-30 border-y border-border bg-background/90 backdrop-blur-md" aria-label="Categorias do menu">
      <div className="relative mx-auto max-w-6xl">
        <div ref={scroller} className="scrollbar-none flex gap-2 overflow-x-auto px-6 py-3">
          {menuCategories.map((c) => (
            <a
              key={c.id}
              data-id={c.id}
              href={`#${c.id}`}
              aria-current={active === c.id ? "true" : undefined}
              onClick={() => setActive(c.id)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.18em] transition-colors",
                active === c.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-foreground/80 hover:border-primary hover:text-primary",
              )}
            >
              {c.title}
            </a>
          ))}
        </div>
        {/* Indica que a barra desliza (telemóvel) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent lg:hidden" />
      </div>
    </nav>
  );
}
