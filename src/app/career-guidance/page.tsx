import { BadgeCheck, BriefcaseBusiness, ClipboardCheck, FileText, Presentation } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { GlassCard, PageHero, Section, SectionHeader } from "@/components/ui/section";
import { makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "Career Guidance",
  path: "/career-guidance",
  description: "Career guidance, demo class booking, scholarships, and course comparison at GCTI.",
});

const guidance = [
  { icon: ClipboardCheck, title: "Skill audit", body: "Understand current comfort level, goals, and course fit." },
  { icon: FileText, title: "Resume review", body: "Build a clear resume with projects, certificates, and practical work." },
  { icon: Presentation, title: "Mock interviews", body: "Practice communication, technical questions, and portfolio explanation." },
  { icon: BadgeCheck, title: "Course comparison", body: "Compare duration, fees, syllabus, eligibility, and job outcomes." },
];

export default function CareerGuidancePage() {
  return (
    <>
      <PageHero
        eyebrow="Career guidance"
        title="Choose skills with a clearer career plan."
        description="GCTI helps learners compare courses, book demo classes, understand scholarships, and prepare for interviews."
      />
      <Section>
        <SectionHeader
          eyebrow="Guidance services"
          title="Support before and after enrollment."
          description="Guidance is built around practical goals, portfolio proof, and better decision-making."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {guidance.map((item) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.title}>
                <Icon aria-hidden className="size-8 text-primary" />
                <h2 className="mt-5 text-xl font-black">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.body}</p>
              </GlassCard>
            );
          })}
        </div>
      </Section>
      <Section>
        <GlassCard className="grid gap-5 bg-primary text-primary-foreground md:grid-cols-[auto_1fr_auto] md:items-center">
          <BriefcaseBusiness aria-hidden className="size-12" />
          <div>
            <h2 className="text-3xl font-black">Book a demo class or scholarship discussion.</h2>
            <p className="mt-2 text-primary-foreground/80">
              Admissions can help compare course paths and available fee support.
            </p>
          </div>
          <ButtonLink href="/contact" variant="secondary">
            Contact team
          </ButtonLink>
        </GlassCard>
      </Section>
    </>
  );
}
