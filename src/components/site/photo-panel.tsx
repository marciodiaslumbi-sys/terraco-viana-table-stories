import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Empty spaces never stand in for actual photographs of the restaurant. */
export function PhotoPanel({ src, alt, className = "aspect-[4/3]", priority = false }: { src?: string | null; alt: string; className?: string; priority?: boolean }) {
  if (src) return <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" className={cn("w-full object-cover", className)} />;
  return (
    <div className={cn("flex w-full flex-col items-center justify-center gap-3 border border-dashed border-primary/30 bg-card px-5 text-center", className)}>
      <ImageIcon className="h-7 w-7 text-primary/60" aria-hidden="true" />
      <p className="font-display text-2xl text-foreground/85">{alt}</p>
      <p className="text-xs text-muted-foreground">Fotografia oficial a adicionar</p>
    </div>
  );
}