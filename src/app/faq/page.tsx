import { ChevronDown } from "lucide-react";
import { PageHero, Section } from "@/components/ui/section";
import { faqs } from "@/lib/data";
import { makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "FAQ",
  path: "/faq",
  description: "Frequently asked questions about GCTI admissions, courses, certificates, and placement support.",
});

export default function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions students ask before joining."
        description="Clear answers about courses, certificates, online admission, study materials, and placement support."
      />
      <Section className="grid gap-4">
        {faqs.map((faq) => (
          <details key={faq.question} className="group rounded-[8px] border border-border bg-card p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-black">
              {faq.question}
              <ChevronDown aria-hidden className="size-5 shrink-0 transition group-open:rotate-180" />
            </summary>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">{faq.answer}</p>
          </details>
        ))}
      </Section>
    </>
  );
}
