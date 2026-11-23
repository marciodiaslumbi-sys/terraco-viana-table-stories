import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { navLinks, restaurant } from "@/content/site";
import { cn } from "@/lib/utils";

function Logo() {
  return (
    <Link to="/" className="group flex flex-col leading-none" aria-label={`${restaurant.name} — início`}>
      <span className="font-display text-3xl tracking-wide text-foreground transition-colors group-hover:text-primary">
        Terraço
      </span>
      <span className="mt-1 text-[0.58rem] uppercase tracking-[0.42em] text-primary">Restaurante · Viana</span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        scrolled ? "border-b border-border bg-background/85 py-3 backdrop-blur-md" : "bg-transparent py-5",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={cn(
                "text-[0.78rem] uppercase tracking-[0.2em] transition-colors hover:text-primary",
                pathname === l.to ? "text-primary" : "text-foreground/80",
              )}
            >
              {l.label}
            </Link>
          ))}
          <Button asChild variant="gold" size="sm" className="rounded-full px-5 uppercase tracking-[0.16em]">
            <Link to="/reservas">Reservar</Link>
          </Button>
        </nav>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost"
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground lg:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full max-w-sm border-l border-border bg-background p-0 [&>button]:hidden">
            <SheetTitle className="sr-only">Menu de navegação</SheetTitle>
            <div className="flex items-center justify-between px-6 py-5">
              <Logo />
              <SheetClose asChild>
                <Button variant="ghost"
                  type="button"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border"
                  aria-label="Fechar menu"
                >
                  <X className="h-5 w-5" />
                </Button>
              </SheetClose>
            </div>
            <nav className="mt-6 flex flex-col px-6" aria-label="Navegação móvel">
              {navLinks.map((l, i) => (
                <SheetClose asChild key={l.to}>
                  <Link
                    to={l.to}
                    className={cn(
                      "animate-fade-up border-b border-border py-4 font-display text-3xl transition-colors hover:text-primary",
                      pathname === l.to ? "text-primary" : "text-foreground",
                    )}
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    {l.label}
                  </Link>
                </SheetClose>
              ))}
              <SheetClose asChild>
                <Button asChild variant="gold" size="xl" className="mt-8">
                  <Link to="/reservas">Reservar mesa</Link>
                </Button>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
