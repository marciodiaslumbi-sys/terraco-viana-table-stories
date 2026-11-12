import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { ReservationForm } from "@/components/site/reservation-form";
import { PendingBadge } from "@/components/site/pending-badge";
import { fullAddress, images, restaurant } from "@/content/site";

export const Route = createFileRoute("/reservas")({
  head: () => ({
    meta: [
      { title: "Reservas — Restaurante Terraço, Viana" },
      { name: "description", content: "Peça a sua reserva de mesa no Restaurante Terraço, em Viana, Luanda, pelo formulário ou WhatsApp." },
      { property: "og:title", content: "Reservar mesa — Restaurante Terraço" },
      { property: "og:description", content: "Peça a sua reserva online ou por WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReservasPage,
});

function ReservasPage() {
  return (
    <>
      <PageHero eyebrow="Reservas" title="Reserve a sua mesa" text="Preencha o pedido e entraremos em contacto para confirmar." image={images.interior} />
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1fr_1.6fr]">
        <div className="space-y-6 text-sm">
          <div>
            <p className="eyebrow">Morada</p>
            <p className="mt-2 text-foreground/85">{fullAddress}</p>
          </div>
          <div>
            <p className="eyebrow">Horário</p>
            <p className="mt-2 text-foreground/85">{restaurant.hours.display}<PendingBadge show={!restaurant.hours.confirmed} /></p>
          </div>
          <div>
            <p className="eyebrow">Telefone</p>
            <a href={`tel:${restaurant.phone.tel}`} className="mt-2 inline-block text-foreground/85 hover:text-primary">{restaurant.phone.display}</a>
            <PendingBadge show={!restaurant.phone.confirmed} />
          </div>
        </div>
        <ReservationForm />
      </section>
    </>
  );
}
