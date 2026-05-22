import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Download,
  FileBadge2,
  Quote,
  Sparkles,
} from "lucide-react";
import { CourseCard } from "@/components/course-card";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { HeroScene } from "@/components/home/hero-scene";
import { LiveCounter } from "@/components/home/live-counter";
import { ButtonLink } from "@/components/ui/button";
import { GlassCard, Section, SectionHeader } from "@/components/ui/section";
import {
  courses,
  events,
  faculty,
  featureHighlights,
  gallery,
  notices,
  placementPartners,
  stats,
  successStories,
  testimonials,
} from "@/lib/data";

export default function Home() {
  const featuredCourses = courses.filter((course) => course.featured);

  return (
    <>
      <HeroScene />

      <Section className="py-8 sm:py-10">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <GlassCard key={stat.label}>
                <Icon aria-hidden className="size-7 text-primary" />
                <p className="mt-5 text-4xl font-black tracking-normal">
                  <LiveCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm font-bold text-muted-foreground">{stat.label}</p>
              </GlassCard>
            );
          })}
        </div>
      </Section>

      <Section className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <SectionHeader
            eyebrow="About GCTI"
            title="A practical computer training institute for career-ready skills."
            description="GCTI blends structured classroom learning with lab practice, mentor feedback, digital certificates, and placement support for students who want usable skills."
          />
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/about" variant="secondary">
              Learn about us
              <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
            <ButtonLink href="/admission">
              Start admission
              <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {featureHighlights.map((feature) => {
            const Icon = feature.icon;
            return (
              <GlassCard key={feature.title}>
                <Icon aria-hidden className="size-7 text-accent" />
                <h3 className="mt-4 text-xl font-black">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.body}</p>
              </GlassCard>
            );
          })}
        </div>
      </Section>

      <Section>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Featured courses"
            title="Courses designed around practical outcomes."
            description="Choose focused programs for office work, accounting, design, networking, analytics, and modern web development."
          />
          <ButtonLink href="/courses" variant="secondary" className="w-fit">
            View all courses
            <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredCourses.map((course) => (
            <CourseCard key={course.slug} course={course} compact />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Success stories"
          title="Learners who turned practice into progress."
          description="Top rankers, portfolio builders, and placement-ready students are highlighted through practical assessment outcomes."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {successStories.map((story) => (
            <article key={story.name} className="rounded-[8px] border border-border bg-card p-6">
              <Sparkles aria-hidden className="size-6 text-warning" />
              <h3 className="mt-4 text-xl font-black">{story.name}</h3>
              <p className="mt-1 text-sm font-bold text-primary">{story.course}</p>
              <p className="mt-4 text-4xl font-black">{story.score}</p>
              <p className="mt-2 text-sm text-muted-foreground">{story.highlight}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <GlassCard>
            <SectionHeader
              eyebrow="Testimonials"
              title="Student feedback that stays close to the work."
              description="Mentors review projects, guide practice, and help students prepare for real interviews and office workflows."
            />
            <div className="grid gap-4">
              {testimonials.map((testimonial) => (
                <article key={testimonial.name} className="rounded-[8px] bg-background p-5">
                  <Quote aria-hidden className="size-5 text-primary" />
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{testimonial.quote}</p>
                  <div className="mt-4">
                    <p className="font-black">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.outcome}</p>
                  </div>
                </article>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <SectionHeader
              eyebrow="Placement highlights"
              title="Career support with partner outreach."
              description="Students receive resume checks, mock interviews, recruiter updates, and internship guidance."
            />
            <div className="grid grid-cols-2 gap-3">
              {placementPartners.map((partner) => (
                <div key={partner} className="rounded-[8px] border border-border bg-background p-4 text-sm font-black">
                  {partner}
                </div>
              ))}
            </div>
            <ButtonLink href="/placement-assistance" className="mt-5 w-full" variant="accent">
              Placement assistance
              <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
          </GlassCard>
        </div>
      </Section>

      <Section>
        <div className="grid gap-5 lg:grid-cols-2">
          <GlassCard>
            <div className="mb-5 flex items-center gap-3">
              <CalendarDays aria-hidden className="size-7 text-primary" />
              <h2 className="text-2xl font-black">Upcoming events</h2>
            </div>
            <div className="grid gap-3">
              {events.map((event) => (
                <div key={event.title} className="rounded-[8px] border border-border bg-background p-4">
                  <p className="text-xs font-black uppercase tracking-normal text-accent">{event.type}</p>
                  <h3 className="mt-1 font-black">{event.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{event.date} - {event.location}</p>
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard>
            <div className="mb-5 flex items-center gap-3">
              <BadgeCheck aria-hidden className="size-7 text-primary" />
              <h2 className="text-2xl font-black">Latest notices</h2>
            </div>
            <div className="grid gap-3">
              {notices.map((notice) => (
                <div key={notice.title} className="rounded-[8px] border border-border bg-background p-4">
                  <p className="text-xs font-black uppercase tracking-normal text-primary">{notice.priority}</p>
                  <h3 className="mt-1 font-black">{notice.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{notice.date} - {notice.audience}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </Section>

      <Section>
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeader
              eyebrow="Campus gallery"
              title="A modern learning environment for practical training."
              description="Classroom sessions, smart labs, seminars, certificate events, and portfolio showcases."
            />
            <ButtonLink href="/gallery" variant="secondary">
              Open gallery
              <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {gallery.slice(0, 4).map((item) => (
              <div key={item.title} className={`min-h-40 rounded-[8px] bg-gradient-to-br ${item.gradient} p-5 text-white shadow-lg`}>
                <p className="text-xs font-black uppercase tracking-normal">{item.type}</p>
                <h3 className="mt-16 text-xl font-black">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Faculty highlights"
          title="Mentors with classroom and industry experience."
          description="Faculty members guide students through practical labs, assignments, assessment, and portfolio review."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {faculty.map((member) => (
            <article key={member.name} className="rounded-[8px] border border-border bg-card p-5">
              <div className="flex size-14 items-center justify-center rounded-[8px] bg-primary/10 text-xl font-black text-primary">
                {member.name.split(" ").map((part) => part[0]).join("")}
              </div>
              <h3 className="mt-4 text-xl font-black">{member.name}</h3>
              <p className="mt-1 text-sm font-bold text-accent">{member.title}</p>
              <p className="mt-3 text-sm text-muted-foreground">{member.experience} - {member.qualification}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <GlassCard className="grid gap-8 bg-primary text-primary-foreground lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <FileBadge2 aria-hidden className="size-9" />
            <h2 className="mt-5 text-3xl font-black sm:text-5xl">Download prospectus and plan your next skill.</h2>
            <p className="mt-4 max-w-2xl text-primary-foreground/80">
              Explore scholarships, demo class booking, course comparisons, certification paths, and placement support.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/admission" variant="secondary">
                Apply now
                <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href="/career-guidance" variant="ghost" className="border border-white/25 text-white hover:bg-white/10">
                Career guidance
                <Download aria-hidden className="size-4" />
              </ButtonLink>
            </div>
          </div>
          <div className="rounded-[8px] bg-white/10 p-5 backdrop-blur">
            <p className="mb-3 text-sm font-black uppercase tracking-normal">Newsletter</p>
            <NewsletterForm />
          </div>
        </GlassCard>
      </Section>
    </>
  );
}
