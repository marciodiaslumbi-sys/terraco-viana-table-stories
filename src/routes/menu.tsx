import { createFileRoute, Link } from "@tanstack/react-router";
import { ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { images, menuCategories, restaurant } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Restaurante Terraço, Viana" },
      { name: "description", content: "Menu do Restaurante Terraço: pratos angolanos e portugueses, churrasco, buffet, sobremesas e bebidas." },
      { property: "og:title", content: "Menu gastronómico — Restaurante Terraço" },
      { property: "og:description", content: "Pratos angolanos e portugueses, churrasco, buffet, sobremesas e bebidas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <>
      <PageHero eyebrow="Menu gastronómico" title="À mesa no Terraço" text="Cozinha angolana e portuguesa, churrasco, buffet, sobremesas e bebidas." image={images.churrasco} />
      <nav className="sticky top-[68px] z-30 border-y border-border bg-background/90 backdrop-blur-md" aria-label="Categorias do menu">
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-6 py-3">
          {menuCategories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="shrink-0 rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.18em] text-foreground/80 transition-colors hover:border-primary hover:text-primary">
              {c.title}
            </a>
          ))}
        </div>
      </nav>
      <div className="mx-auto max-w-6xl space-y-24 px-6 py-20">
        {menuCategories.map((c) => (
          <section key={c.id} id={c.id} className="grid scroll-mt-12 gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
            <Reveal>
              <img src={c.image} alt={c.title} loading="lazy" width={1024} height={1024} className="aspect-square w-full rounded-2xl object-cover shadow-elegant" />
            </Reveal>
            <Reveal delay={100}>
              <h2 className="text-4xl md:text-5xl">{c.title}</h2>
              <div className="gold-rule mt-5" />
              <p className="mt-5 text-muted-foreground">{c.description}</p>
              {c.items.length > 0 ? (
                <ul className="mt-8 space-y-6">
                  {c.items.map((it) => (
                    <li key={it.name} className="flex gap-4 border-b border-border pb-6">
                      {it.image ? <img src={it.image} alt={it.name} loading="lazy" className="h-20 w-20 shrink-0 rounded-lg object-cover" /> : null}
                      <div className="flex-1">
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="text-2xl">{it.name}</h3>
                          {it.price ? <span className="font-display text-xl text-primary">{it.price}</span> : null}
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">{it.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-8 rounded-xl border border-dashed border-primary/40 p-6">
                  <div className="flex gap-4">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                      <ImageIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-display text-2xl">Pratos a confirmar</p>
                      <p className="mt-1 text-sm text-muted-foreground">Os pratos, descrições e preços desta categoria serão publicados após confirmação pelo restaurante.</p>
                    </div>
                  </div>
                  <Button asChild variant="whatsapp" size="sm" className="mt-5 rounded-full px-5">
                    <a href={whatsappUrl(`Olá, ${restaurant.name}! Gostaria de conhecer as opções de ${c.title.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon className="h-4 w-4" /> Pedir informações
                    </a>
                  </Button>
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
