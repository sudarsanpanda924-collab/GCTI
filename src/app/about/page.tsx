import { Award, Eye, Flag, MessageSquareQuote, Target } from "lucide-react";
import { GlassCard, PageHero, Section, SectionHeader } from "@/components/ui/section";
import { achievements } from "@/lib/data";
import { makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "About Us",
  path: "/about",
  description: "Learn about GCTI, its mission, vision, achievements, and director message.",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About GCTI"
        title="Practical computer education with a career-first mindset."
        description="GCTI helps learners build digital confidence through structured courses, lab practice, assessments, mentoring, and certification."
      />
      <Section className="grid gap-5 lg:grid-cols-3">
        {[
          {
            icon: Flag,
            title: "Institute history",
            body: "Started as a focused computer fundamentals center, GCTI has grown into a multi-program training institute with office automation, accounting, design, networking, analytics, and web development tracks.",
          },
          {
            icon: Target,
            title: "Mission",
            body: "Deliver accessible, practical, and career-relevant computer education for students, job seekers, and working professionals.",
          },
          {
            icon: Eye,
            title: "Vision",
            body: "Become a trusted digital skills campus where every learner can move from practice to confidence and from confidence to opportunity.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <GlassCard key={item.title}>
              <Icon aria-hidden className="size-8 text-primary" />
              <h2 className="mt-5 text-2xl font-black">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.body}</p>
            </GlassCard>
          );
        })}
      </Section>

      <Section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <GlassCard>
          <MessageSquareQuote aria-hidden className="size-8 text-accent" />
          <h2 className="mt-5 text-3xl font-black">Director message</h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            GCTI was built for students who want more than a certificate. We focus on usable skills,
            disciplined lab practice, honest feedback, and confidence. Our goal is simple: every
            learner should leave with proof of work, clarity about the next step, and the courage to
            keep improving.
          </p>
          <p className="mt-5 font-black">Goutam Kumar</p>
          <p className="text-sm text-muted-foreground">Director, GCTI</p>
        </GlassCard>

        <div>
          <SectionHeader
            eyebrow="Achievement timeline"
            title="Milestones that shaped the institute."
            description="A steady upgrade path from classroom basics to a digital campus platform."
          />
          <div className="grid gap-4">
            {achievements.map((item) => (
              <div key={item.year} className="grid gap-4 rounded-[8px] border border-border bg-card p-5 sm:grid-cols-[90px_1fr]">
                <span className="font-mono text-xl font-black text-primary">{item.year}</span>
                <span>
                  <span className="block font-black">{item.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{item.body}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <GlassCard className="grid gap-5 bg-accent text-accent-foreground md:grid-cols-[auto_1fr] md:items-center">
          <Award aria-hidden className="size-14" />
          <div>
            <h2 className="text-3xl font-black">Achievements</h2>
            <p className="mt-2 text-accent-foreground/80">
              Thousands of learners trained, practical lab culture, certificate verification, and a
              growing placement partner network.
            </p>
          </div>
        </GlassCard>
      </Section>
    </>
  );
}
