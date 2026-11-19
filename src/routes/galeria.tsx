import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { ReserveCta } from "@/components/site/reserve-cta";
import { hasIllustrativeImages, images } from "@/content/site";

export const Route = createFileRoute("/galeria")({
  head: () => ({
    meta: [
      { title: "Galeria — Restaurante Terraço, Viana" },
      { name: "description", content: "Galeria do Restaurante Terraço: pratos, interior, esplanada, eventos e ambiente." },
      { property: "og:title", content: "Galeria — Restaurante Terraço" },
      { property: "og:description", content: "Pratos, espaço e eventos do Restaurante Terraço em Viana, Luanda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GaleriaPage,
});

function GaleriaPage() {
  return (
    <>
      <PageHero eyebrow="Galeria" title="Ambiente & sabores" text={hasIllustrativeImages ? "Imagens ilustrativas, a substituir por fotografias reais do restaurante." : "Pratos, espaço e momentos vividos no Terraço."} image={images.hero} />
      <section className="mx-auto max-w-6xl px-6 pt-14 md:pt-20">
        <GalleryGrid />
      </section>
      <ReserveCta title="Venha viver o Terraço" secondary={{ to: "/menu", label: "Ver o menu" }} />
    </>
  );
}
