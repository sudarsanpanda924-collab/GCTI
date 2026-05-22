import { Mail, MapPin, Phone, Send } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { ButtonLink } from "@/components/ui/button";
import { GlassCard, PageHero, Section } from "@/components/ui/section";
import { makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "Contact",
  path: "/contact",
  description: "Contact GCTI for admissions, courses, certificates, placements, and institute support.",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to the GCTI admission and support team."
        description="Send a message, call, email, use WhatsApp, or visit the campus."
      />
      <Section className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="grid gap-4">
          {[
            { icon: Phone, label: "Phone", value: "+91 98765 43210" },
            { icon: Mail, label: "Email", value: "admissions@gcti.edu.in" },
            { icon: MapPin, label: "Campus", value: "Main Road, Ganjam, Odisha, India" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.label}>
                <Icon aria-hidden className="size-7 text-primary" />
                <p className="mt-4 text-sm font-black uppercase tracking-normal text-muted-foreground">{item.label}</p>
                <p className="mt-1 text-lg font-black">{item.value}</p>
              </GlassCard>
            );
          })}
          <ButtonLink href="https://wa.me/919876543210" variant="accent">
            <Send aria-hidden className="size-4" />
            WhatsApp now
          </ButtonLink>
          <div className="min-h-72 rounded-[8px] border border-border bg-[linear-gradient(135deg,rgba(21,94,239,0.18),rgba(124,58,237,0.18)),repeating-linear-gradient(45deg,transparent_0,transparent_18px,rgba(17,24,39,0.05)_18px,rgba(17,24,39,0.05)_20px)] p-5">
            <p className="text-sm font-black uppercase tracking-normal text-primary">Map section</p>
            <p className="mt-36 max-w-xs text-2xl font-black">GCTI campus location preview</p>
          </div>
        </div>
        <GlassCard>
          <ContactForm />
        </GlassCard>
      </Section>
    </>
  );
}
