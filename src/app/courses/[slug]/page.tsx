import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, BriefcaseBusiness, Clock, IndianRupee, UserRound } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { GlassCard, PageHero, Section, SectionHeader } from "@/components/ui/section";
import { courses } from "@/lib/data";
import { formatCurrency, makeMetadata } from "@/lib/utils";

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);

  if (!course) return {};

  return makeMetadata({
    title: course.title,
    path: `/courses/${course.slug}`,
    description: course.summary,
  });
}

export default async function CourseDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);

  if (!course) notFound();

  const Icon = course.icon;

  return (
    <>
      <PageHero eyebrow={course.category} title={course.title} description={course.summary}>
        <ButtonLink href={`/admission?course=${course.slug}`}>
          Apply for this course
          <ArrowRight aria-hidden className="size-4" />
        </ButtonLink>
      </PageHero>

      <Section className="grid gap-5 lg:grid-cols-4">
        {[
          { icon: Clock, label: "Duration", value: course.duration },
          { icon: IndianRupee, label: "Fees", value: formatCurrency(course.fees) },
          { icon: BadgeCheck, label: "Eligibility", value: course.eligibility },
          { icon: UserRound, label: "Instructor", value: course.instructor },
        ].map((item) => {
          const DetailIcon = item.icon;
          return (
            <GlassCard key={item.label}>
              <DetailIcon aria-hidden className="size-7 text-primary" />
              <p className="mt-4 text-sm font-black uppercase tracking-normal text-muted-foreground">{item.label}</p>
              <p className="mt-1 text-xl font-black">{item.value}</p>
            </GlassCard>
          );
        })}
      </Section>

      <Section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHeader
            eyebrow="Syllabus"
            title="Structured modules with practical checkpoints."
            description={`Mode: ${course.mode}. Each module includes guided practice, assignments, and assessment feedback.`}
          />
          <div className="grid gap-3">
            {course.syllabus.map((item, index) => (
              <div key={item} className="grid grid-cols-[auto_1fr] gap-4 rounded-[8px] border border-border bg-card p-5">
                <span className="flex size-9 items-center justify-center rounded-[8px] bg-primary text-sm font-black text-primary-foreground">
                  {index + 1}
                </span>
                <p className="font-bold">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <GlassCard>
          <Icon aria-hidden className="size-10 text-accent" />
          <h2 className="mt-5 text-2xl font-black">Career opportunities</h2>
          <div className="mt-4 grid gap-3">
            {course.careers.map((career) => (
              <div key={career} className="flex items-center gap-3 rounded-[8px] bg-background p-3">
                <BriefcaseBusiness aria-hidden className="size-4 text-primary" />
                <span className="font-bold">{career}</span>
              </div>
            ))}
          </div>
          <h3 className="mt-6 font-black">Tools covered</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {course.tools.map((tool) => (
              <span key={tool} className="rounded-[8px] bg-muted px-3 py-1 text-sm font-bold text-muted-foreground">
                {tool}
              </span>
            ))}
          </div>
        </GlassCard>
      </Section>
    </>
  );
}
