import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";
import { MapEmbed } from "@/components/site/map-embed";
import { PendingBadge } from "@/components/site/pending-badge";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { fullAddress, images, restaurant } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/contactos")({
  head: () => ({
    meta: [
      { title: "Contactos e localização — Restaurante Terraço, Viana" },
      { name: "description", content: "Morada, telefone, horário e mapa do Restaurante Terraço: Rua Monsenhor Mendes das Neves, n.º 25, Viana, Luanda." },
      { property: "og:title", content: "Contactos — Restaurante Terraço" },
      { property: "og:description", content: "Rua Monsenhor Mendes das Neves, n.º 25, Viana, Luanda, Angola." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactosPage,
});

function ContactosPage() {
  return (
    <>
      <PageHero eyebrow="Contactos" title="Venha visitar-nos" text={fullAddress} image={images.hero} />
      <section className="mx-auto grid max-w-6xl grid-cols-1 section-pad gap-10 px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="min-w-0 space-y-8">
          <div className="flex gap-4">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
            <div>
              <p className="eyebrow">Morada</p>
              <p className="mt-2 text-lg">{restaurant.name}</p>
              <p className="text-foreground/80">{restaurant.address.street}</p>
              <p className="text-foreground/80">{restaurant.address.area}, {restaurant.address.city}, {restaurant.address.country}<PendingBadge show={!restaurant.address.confirmed} /></p>
            </div>
          </div>
          <div className="flex gap-4">
            <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" />
            <div>
              <p className="eyebrow">Telefone</p>
              {restaurant.phone.confirmed ? <a href={`tel:${restaurant.phone.tel}`} className="mt-2 inline-block text-lg hover:text-primary">{restaurant.phone.display}</a> : <p className="mt-2 inline-block text-lg">{restaurant.phone.display}</p>}
              <PendingBadge show={!restaurant.phone.confirmed} />
            </div>
          </div>
          <div className="flex gap-4">
            <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" />
            <div>
              <p className="eyebrow">Horário</p>
              <p className="mt-2 text-lg">{restaurant.hours.display}<PendingBadge show={!restaurant.hours.confirmed} /></p>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            {restaurant.phone.confirmed ? <Button asChild variant="gold" size="xl"><a href={`tel:${restaurant.phone.tel}`}>Ligar agora</a></Button> : null}
            {restaurant.whatsapp.confirmed ? <Button asChild variant="whatsapp" size="xl">
              <a href={whatsappUrl(`Olá, ${restaurant.name}!`)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
            </Button> : null}
            {!restaurant.whatsapp.confirmed ? (
              <p className="-mt-1 text-center text-xs text-muted-foreground">Telefone e WhatsApp aguardam confirmação. Pode enviar um pedido pelo formulário de reservas.</p>
            ) : null}
            <Button asChild variant="goldOutline" size="xl">
              <a href={restaurant.mapsUrl} target="_blank" rel="noopener noreferrer">Abrir no Google Maps</a>
            </Button>
            <Button asChild variant="link" className="text-xs uppercase tracking-[0.2em]"><Link to="/reservas">Reservar mesa</Link></Button>
          </div>
        </div>
        <div><MapEmbed className="h-full min-h-[320px] md:min-h-[420px]" /><p className="mt-3 text-xs text-muted-foreground">Mapa baseado na morada publicada. O ponto exato e a morada aguardam confirmação pelo proprietário.</p></div>
      </section>
    </>
  );
}
