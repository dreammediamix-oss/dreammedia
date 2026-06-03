import { PageShell } from "@/components/layout/page-shell";
import { Reveal } from "@/components/sections/reveal";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

const pillars = [
  {
    title: "Vision",
    text: "To become a trusted studio home for visually daring short films that launch emerging filmmakers onto the festival and feature pipeline."
  },
  {
    title: "Mission",
    text: "Discover and produce outstanding stories from emerging filmmakers with the discipline, taste, and care of a premium independent studio."
  },
  {
    title: "Process",
    text: "We review each submission for emotional clarity, cinematic voice, and production viability before opening creative development conversations."
  }
];

export const metadata = {
  title: "About DreamMedia"
};

export default function AboutPage() {
  return (
    <PageShell>
      <section className="py-24">
        <div className="container space-y-16">
          <SectionHeading
            align="center"
            description="DreamMedia was created to bridge raw storytelling talent with serious production opportunity. Our curatorial model favors voice, restraint, atmosphere, and the kind of work audiences remember long after the credits fade."
            eyebrow="About"
            title="A Studio Platform Built For The Next Wave Of Filmmakers"
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {pillars.map((pillar, index) => (
              <Reveal delay={index * 0.12} key={pillar.title}>
                <Card className="h-full rounded-[30px] p-8">
                  <p className="text-sm uppercase tracking-[0.35em] text-gold">{pillar.title}</p>
                  <h2 className="mt-5 font-serif text-3xl text-white">{pillar.title}</h2>
                  <p className="mt-4 text-sm leading-8 text-muted">{pillar.text}</p>
                </Card>
              </Reveal>
            ))}
          </div>

          <div className="grid gap-8 rounded-[36px] border border-gold/20 bg-[linear-gradient(135deg,rgba(212,175,55,0.08),rgba(255,255,255,0.02))] p-10 md:grid-cols-2 md:p-14">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.35em] text-gold">What We Look For</p>
              <h2 className="font-serif text-4xl text-white">Originality, emotional precision, and production intelligence.</h2>
            </div>
            <div className="space-y-5 text-sm leading-8 text-muted">
              <p>
                DreamMedia is interested in scripts with strong directorial identity, contained but cinematic ambition, and a clear understanding of tone.
              </p>
              <p>
                We are especially drawn to stories that feel personal, atmospheric, and globally resonant without losing the intimacy that defines great short-form filmmaking.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
