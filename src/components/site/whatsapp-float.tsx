import { whatsappUrl } from "@/lib/whatsapp";
import { restaurant } from "@/content/site";
import { WhatsAppIcon } from "./whatsapp-icon";

export function WhatsAppFloat() {
  if (!restaurant.whatsapp.confirmed) return null;
  return (
    <a
      href={whatsappUrl(`Olá, ${restaurant.name}! Gostaria de obter mais informações.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar connosco no WhatsApp"
      className="animate-pulse-ring fixed bottom-4 right-3 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-elegant transition-transform duration-300 hover:scale-110 md:bottom-8 md:right-8 md:h-14 md:w-14"
    >
      <WhatsAppIcon className="h-6 w-6 md:h-7 md:w-7" />
    </a>
  );
}
