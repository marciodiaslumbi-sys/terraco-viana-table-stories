import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  text?: string | undefined;
  align?: "center" | "left";
  className?: string | undefined;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" ? "mx-auto text-center" : "", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-4xl leading-tight md:text-5xl">{title}</h2>
      <div className={cn("gold-rule mt-6", align === "center" ? "mx-auto" : "")} />
      {text ? <p className="mt-6 text-base leading-relaxed text-muted-foreground">{text}</p> : null}
    </div>
  );
}
