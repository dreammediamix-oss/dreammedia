import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl space-y-5", align === "center" && "mx-auto text-center", className)}>
      <Badge>{eyebrow}</Badge>
      <h2 className="font-serif text-4xl leading-tight text-balance text-white md:text-5xl">{title}</h2>
      <p className="text-base leading-8 text-muted md:text-lg">{description}</p>
    </div>
  );
}
