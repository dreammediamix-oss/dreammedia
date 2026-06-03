import { processSteps } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/sections/reveal";

export function ProcessSection() {
  return (
    <section className="section-grid py-24">
      <div className="container space-y-12">
        <SectionHeading
          description="From first page to production discussion, DreamMedia is built to discover stories with artistic edge and real execution potential."
          eyebrow="Our Process"
          title="Designed To Move Filmmakers From Submission To Screen"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {processSteps.map((step, index) => (
            <Reveal delay={index * 0.1} key={step.title}>
              <div className="glass-card h-full rounded-[28px] p-8">
                <p className="text-sm uppercase tracking-[0.35em] text-gold">0{index + 1}</p>
                <h3 className="mt-5 font-serif text-3xl text-white">{step.title}</h3>
                <p className="mt-4 text-sm leading-8 text-muted">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
