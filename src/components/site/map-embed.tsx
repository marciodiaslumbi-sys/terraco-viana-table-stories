import { restaurant, fullAddress } from "@/content/site";

export function MapEmbed({ className }: { className?: string }) {
  return (
    <div className={className}>
      <iframe
        title={`Mapa — ${restaurant.name}, ${fullAddress}`}
        src={restaurant.mapEmbedUrl}
        className="h-full min-h-[340px] w-full rounded-xl border border-border grayscale-[35%]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
