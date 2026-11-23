import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PhotoPanel } from "./photo-panel";
import { gallery, type GalleryCategory } from "@/content/site";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

const filters: ("Todas" | GalleryCategory)[] = ["Todas", "Pratos", "Espaço", "Eventos"];

export function GalleryGrid({ limit, showFilters = true }: { limit?: number; showFilters?: boolean }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Todas");
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(() => {
    const list = filter === "Todas" ? gallery : gallery.filter((g) => g.category === filter);
    return limit ? list.slice(0, limit) : list;
  }, [filter, limit]);

  const go = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  const current = open === null ? null : items[open];

  return (
    <div>
      {showFilters ? (
        <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filtrar galeria">
          {filters.map((f) => (
            <Button variant="ghost"
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-5 py-2 text-xs uppercase tracking-[0.2em] transition-all duration-300",
                filter === f
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-foreground/80 hover:border-primary hover:text-primary",
              )}
            >
              {f}
            </Button>
          ))}
        </div>
      ) : null}

      {items.length === 0 ? (
        <PhotoPanel alt={filter === "Todas" ? "Galeria do Restaurante Terraço" : filter} className="min-h-56 rounded-lg md:min-h-72" />
      ) : null}

      <div className="columns-2 gap-3 md:columns-3 md:gap-4">
        {items.map((g, i) => (
          <Reveal key={g.src + filter} delay={(i % 3) * 80} className="mb-3 break-inside-avoid md:mb-4">
            <Button variant="ghost"
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block h-auto w-full overflow-hidden rounded-lg p-0"
              aria-label={`Ampliar: ${g.alt}`}
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                decoding="async"
                className={cn(
                  "w-full object-cover transition-transform duration-700 group-hover:scale-105",
                  i % 3 === 1 ? "aspect-[4/5]" : "aspect-square",
                )}
              />
              <span className="bg-card-overlay absolute inset-0 flex items-end p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="text-left">
                  <span className="eyebrow block text-[0.6rem]">
                    {g.category}
                    {g.illustrative ? " · Ilustrativa" : ""}
                  </span>
                  <span className="mt-1 block font-display text-lg text-foreground">{g.alt}</span>
                </span>
              </span>
            </Button>
          </Reveal>
        ))}
      </div>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-5xl border-border bg-background/95 p-2 sm:p-3 [&>button]:hidden">
          <DialogTitle className="sr-only">{current?.alt ?? "Imagem"}</DialogTitle>
          {current ? (
            <div className="relative">
              <img src={current.src} alt={current.alt} className="max-h-[70vh] w-full rounded-md object-contain sm:max-h-[78vh]" />
              <div className="flex flex-col gap-3 px-2 pt-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="font-display text-xl">{current.alt}</p>
                  <p className="text-xs text-muted-foreground">
                    {(open ?? 0) + 1} / {items.length} · {current.category}
                    {current.illustrative ? " · Imagem ilustrativa" : ""}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2 self-end sm:self-auto">
                  <Button variant="ghost" type="button" onClick={() => go(-1)} aria-label="Imagem anterior" className="flex h-10 w-10 items-center justify-center rounded-full border border-border hover:border-primary hover:text-primary">
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" type="button" onClick={() => go(1)} aria-label="Imagem seguinte" className="flex h-10 w-10 items-center justify-center rounded-full border border-border hover:border-primary hover:text-primary">
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" type="button" onClick={() => setOpen(null)} aria-label="Fechar" className="flex h-10 w-10 items-center justify-center rounded-full border border-border hover:border-primary hover:text-primary">
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
