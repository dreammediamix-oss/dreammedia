import { PageShell } from "@/components/layout/page-shell";
import { SubmissionForm } from "@/components/forms/submission-form";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = {
  title: "Submit Script"
};

export default function SubmitPage() {
  return (
    <PageShell>
      <section className="py-24">
        <div className="container grid gap-10 xl:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-6">
            <SectionHeading
              description="Share your short film materials with DreamMedia. We review every submission for story strength, cinematic voice, and development potential."
              eyebrow="Submissions"
              title="Bring Your Script To The Table"
            />
            <div className="glass-card rounded-[28px] p-6 text-sm leading-8 text-muted">
              <p className="text-white">What to prepare</p>
              <p className="mt-3">
                Include a polished screenplay PDF, a clear synopsis, and a director vision that conveys tone, visual grammar, and why this film matters.
              </p>
            </div>
          </div>

          <div className="glass-card rounded-[34px] p-6 md:p-8">
            <SubmissionForm />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
