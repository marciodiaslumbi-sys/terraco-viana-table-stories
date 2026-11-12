export function PageHero({ eyebrow, title, text, image }: { eyebrow: string; title: string; text?: string; image: string }) {
  return (
    <section className="relative isolate flex min-h-[58vh] items-end overflow-hidden pb-16 pt-36 md:min-h-[64vh]">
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
          <p className="animate-fade-up mt-6 max-w-xl text-lg text-foreground/80" style={{ animationDelay: "240ms" }}>
            {text}
          </p>
        ) : null}
      </div>
    </section>
  );
}
