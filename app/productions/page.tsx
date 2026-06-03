import Image from "next/image";
import { ProductionStage } from "@prisma/client";
import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/ui/section-heading";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Productions"
};

const stageOrder: ProductionStage[] = [
  ProductionStage.COMPLETED,
  ProductionStage.UPCOMING,
  ProductionStage.SELECTED
];

export default async function ProductionsPage() {
  const productions = await prisma.production.findMany({
    orderBy: [{ highlighted: "desc" }, { createdAt: "desc" }]
  });

  const grouped = stageOrder.map((stage) => ({
    stage,
    items: productions.filter((production) => production.stage === stage)
  }));

  return (
    <PageShell>
      <section className="py-24">
        <div className="container space-y-16">
          <SectionHeading
            align="center"
            description="Completed films, upcoming productions, and standout scripts currently advancing through the DreamMedia development pipeline."
            eyebrow="Productions"
            title="A Curated Slate Of Cinematic Work In Motion"
          />

          <div className="space-y-14">
            {grouped.map((group) => (
              <div className="space-y-6" key={group.stage}>
                <div className="flex items-end justify-between border-b border-white/10 pb-4">
                  <h2 className="font-serif text-3xl text-white">
                    {group.stage === "COMPLETED"
                      ? "Completed Films"
                      : group.stage === "UPCOMING"
                        ? "Upcoming Productions"
                        : "Selected Scripts"}
                  </h2>
                  <p className="text-sm uppercase tracking-[0.35em] text-gold">{group.items.length} projects</p>
                </div>
                <div className="grid gap-6 lg:grid-cols-3">
                  {group.items.map((production) => (
                    <article className="overflow-hidden rounded-[32px] border border-white/10 bg-surface" key={production.id}>
                      <div className="relative h-80">
                        <Image
                          alt={production.title}
                          className="object-cover"
                          fill
                          src={production.imageUrl}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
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
                        <p className="text-sm leading-8 text-muted">{production.logline}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
