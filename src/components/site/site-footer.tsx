import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Clock } from "lucide-react";
import { navLinks, restaurant, fullAddress, gallery } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { PendingBadge } from "./pending-badge";

export function SiteFooter({ signedIn = false }: { signedIn?: boolean }) {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3 md:gap-12 md:py-16">
        <div>
          <p className="font-display text-4xl">Terraço</p>
          <p className="mt-1 text-[0.6rem] uppercase tracking-[0.42em] text-primary">Restaurante · Viana · Luanda</p>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">{restaurant.tagline}</p>
        </div>
        <div>
          <p className="eyebrow">Navegação</p>
          <ul className="mt-5 grid grid-cols-2 gap-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-foreground/80 transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/reservas" className="text-foreground/80 transition-colors hover:text-primary">
                Reservas
              </Link>
            </li>
            <li><Link to={signedIn ? "/proprietario" : "/auth"} className="text-muted-foreground hover:text-primary">{signedIn ? "Área privada" : "Proprietário"}</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">Visite-nos</p>
          <ul className="mt-5 space-y-4 text-sm text-foreground/80">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <a href={restaurant.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                {fullAddress}<PendingBadge show={!restaurant.address.confirmed} />
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                {restaurant.phone.confirmed ? <a href={`tel:${restaurant.phone.tel}`} className="hover:text-primary">{restaurant.phone.display}</a> : restaurant.phone.display}
                <PendingBadge show={!restaurant.phone.confirmed} />
              </span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                {restaurant.hours.display}
                <PendingBadge show={!restaurant.hours.confirmed} />
              </span>
            </li>
            <li>
              {restaurant.whatsapp.confirmed ? <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-primary underline-offset-4 hover:underline"
              >
                Escrever no WhatsApp
              </a> : <span className="text-muted-foreground">WhatsApp a confirmar</span>}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 pb-20 pt-6 text-xs md:pb-6 text-muted-foreground md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {restaurant.name}. Todos os direitos reservados.</p>
          {gallery.length === 0 ? <p>Fotografias oficiais a adicionar.</p> : null}
        </div>
      </div>
    </footer>
  );
}
