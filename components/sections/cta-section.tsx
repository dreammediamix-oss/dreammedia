import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="py-24">
      <div className="container">
        <div className="gold-ring overflow-hidden rounded-[36px] border border-gold/25 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.22),transparent_32%),linear-gradient(135deg,#111,#0B0B0B)] p-10 md:p-14">
          <div className="grid gap-8 md:grid-cols-[1.5fr_0.8fr] md:items-end">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.35em] text-gold">Ready To Submit</p>
              <h2 className="font-serif text-4xl leading-tight text-white md:text-5xl">
                Pitch the next unforgettable short film with a studio built for emerging voices.
              </h2>
              <p className="max-w-2xl text-base leading-8 text-zinc-300">
                We review cinematic stories with bold perspective, clear directorial intent, and strong emotional architecture.
              </p>
            </div>
            <div className="flex flex-col gap-4 md:items-end">
              <Button asChild size="lg">
                <Link href="/submit">Start Submission</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">Talk To DreamMedia</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
