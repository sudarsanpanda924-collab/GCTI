import { Building2, Handshake, LineChart, UsersRound } from "lucide-react";
import { GlassCard, PageHero, Section, SectionHeader } from "@/components/ui/section";
import { placementPartners } from "@/lib/data";
import { makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "Placement Assistance",
  path: "/placement-assistance",
  description: "Placement assistance, recruiters, partners, and career preparation at GCTI.",
});

export default function PlacementAssistancePage() {
  return (
    <>
      <PageHero
        eyebrow="Placement assistance"
        title="Career support for job-ready learners."
        description="Resume checks, mock interviews, internship guidance, recruiter updates, and partner outreach."
      />
      <Section className="grid gap-5 md:grid-cols-3">
        {[
          { icon: UsersRound, title: "Interview practice", body: "Mock interviews and communication practice for course outcomes." },
          { icon: LineChart, title: "Progress tracking", body: "Completion, attendance, assignments, and portfolio readiness are reviewed." },
          { icon: Handshake, title: "Partner connects", body: "Placement partners receive candidate profiles and skill summaries." },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <GlassCard key={item.title}>
              <Icon aria-hidden className="size-8 text-primary" />
              <h2 className="mt-5 text-2xl font-black">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.body}</p>
            </GlassCard>
          );
        })}
      </Section>
      <Section>
        <SectionHeader
          eyebrow="Recruiters"
          title="Placement partners and hiring channels."
          description="A representative recruiter section for institute outreach and campus placement support."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {placementPartners.map((partner) => (
            <div key={partner} className="flex items-center gap-3 rounded-[8px] border border-border bg-card p-5 font-black">
              <Building2 aria-hidden className="size-5 text-primary" />
              {partner}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
