import { highlights } from "@/lib/data";
import { Reveal } from "@/components/sections/reveal";

export function StatsStrip() {
  return (
    <section className="container -mt-16 relative z-10 pb-12">
      <div className="grid gap-4 md:grid-cols-3">
        {highlights.map((item, index) => (
          <Reveal delay={index * 0.08} key={item.label}>
            <div className="glass-card rounded-[28px] p-6">
              <p className="font-serif text-4xl text-gold">{item.stat}</p>
              <p className="mt-3 max-w-xs text-sm leading-7 text-muted">{item.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
