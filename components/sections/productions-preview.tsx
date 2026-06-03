import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

export async function ProductionsPreview() {
  const productions = await prisma.production.findMany({
    where: { highlighted: true },
    orderBy: { createdAt: "desc" },
    take: 3
  });

  return (
    <section className="py-24">
      <div className="container space-y-12">
        <SectionHeading
          description="A slate curated for voice-driven cinema, built with the visual polish and discipline of a premium studio."
          eyebrow="Selected Projects"
          title="Stories DreamMedia Is Championing"
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {productions.map((production) => (
            <article className="group overflow-hidden rounded-[32px] border border-white/10 bg-surface" key={production.id}>
              <div className="relative h-80 overflow-hidden">
                <Image
                  alt={production.title}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  fill
                  src={production.imageUrl}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute bottom-0 p-6">
                  <p className="text-xs uppercase tracking-[0.35em] text-gold">{production.category}</p>
                  <h3 className="mt-3 font-serif text-3xl text-white">{production.title}</h3>
                </div>
              </div>
              <div className="space-y-4 p-6">
                <div className="flex gap-4 text-xs uppercase tracking-[0.3em] text-muted">
                  <span>{production.year}</span>
                  <span>{production.runtime}</span>
                </div>
                <p className="text-sm leading-7 text-muted">{production.logline}</p>
              </div>
            </article>
          ))}
        </div>
        <Button asChild variant="secondary">
          <Link href="/productions">View Full Slate</Link>
        </Button>
      </div>
    </section>
  );
}
