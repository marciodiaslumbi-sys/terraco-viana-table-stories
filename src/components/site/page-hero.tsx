import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  image: string;
  /** Conteúdo extra por baixo do texto (ex.: aviso "a confirmar"). */
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate flex min-h-[52svh] items-end overflow-hidden pb-10 pt-32 md:min-h-[60vh] md:pb-16 md:pt-36">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="animate-hero-zoom absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="bg-hero-overlay absolute inset-0 -z-10" />
      <div className="mx-auto w-full max-w-6xl px-6">
        <p className="eyebrow animate-fade-up">{eyebrow}</p>
        <h1 className="animate-fade-up mt-4 max-w-3xl text-5xl leading-[1.05] md:text-7xl" style={{ animationDelay: "120ms" }}>
          {title}
        </h1>
        {text ? (
          <p className="animate-fade-up mt-5 max-w-xl text-base text-foreground/80 md:mt-6 md:text-lg" style={{ animationDelay: "240ms" }}>
            {text}
          </p>
        ) : null}
        {children ? (
          <div className="animate-fade-up mt-6" style={{ animationDelay: "320ms" }}>
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
