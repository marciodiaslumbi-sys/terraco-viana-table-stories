import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { ReserveCta } from "@/components/site/reserve-cta";
import { gallery, images } from "@/content/site";

export const Route = createFileRoute("/galeria")({
  head: () => ({
    meta: [
      { title: "Galeria — Restaurante Terraço, Viana" },
      { name: "description", content: "Galeria de fotografias oficiais do Restaurante Terraço, em Viana. Fotografias autorizadas a adicionar." },
      { property: "og:title", content: "Galeria — Restaurante Terraço" },
      { property: "og:description", content: "Fotografias oficiais do Restaurante Terraço em Viana, Luanda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GaleriaPage,
});

function GaleriaPage() {
  return (
    <>
      <PageHero eyebrow="Galeria" title="Ambiente & sabores" text={gallery.length ? "Fotografias reais autorizadas do restaurante." : "As fotografias oficiais serão adicionadas após autorização do restaurante."} image={images.hero} />
      <section className="mx-auto max-w-6xl px-6 pt-14 md:pt-20">
        <GalleryGrid />
      </section>
      <ReserveCta title="Venha viver o Terraço" secondary={{ to: "/menu", label: "Ver o menu" }} />
    </>
  );
}
