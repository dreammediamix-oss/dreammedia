import { CtaSection } from "@/components/sections/cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ProductionsPreview } from "@/components/sections/productions-preview";
import { StatsStrip } from "@/components/sections/stats-strip";
import { PageShell } from "@/components/layout/page-shell";

export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />
      <StatsStrip />
      <ProcessSection />
      <ProductionsPreview />
      <CtaSection />
    </PageShell>
  );
}
