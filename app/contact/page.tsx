import { Mail, MessageSquareMore, Phone, Sparkles } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = {
  title: "Contact"
};

const contacts = [
  {
    title: "General Enquiries",
    detail: "hello@dreammedia.studio",
    icon: Mail
  },
  {
    title: "Business Enquiries",
    detail: "partnerships@dreammedia.studio",
    icon: Sparkles
  },
  {
    title: "Phone",
    detail: "+91 98765 43210",
    icon: Phone
  },
  {
    title: "Social",
    detail: "@dreammedia.studio",
    icon: MessageSquareMore
  }
];

export default function ContactPage() {
  return (
    <PageShell>
      <section className="py-24">
        <div className="container space-y-12">
          <SectionHeading
            align="center"
            description="For partnerships, slate discussions, or DreamMedia platform support, our team is available through the channels below."
            eyebrow="Contact"
            title="Talk To The Studio"
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {contacts.map((item) => {
              const Icon = item.icon;
              return (
                <Card className="rounded-[30px] p-7" key={item.title}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-6 font-serif text-2xl text-white">{item.title}</h2>
                  <p className="mt-3 break-words text-sm text-muted">{item.detail}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
