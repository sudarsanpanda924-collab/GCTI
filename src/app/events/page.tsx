import { CalendarDays, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { GlassCard, PageHero, Section } from "@/components/ui/section";
import { events } from "@/lib/data";
import { makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "Events",
  path: "/events",
  description: "Upcoming GCTI workshops, seminars, career events, and showcases.",
});

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Workshops, seminars, and student showcases."
        description="Track upcoming programs that help students practice, present, prepare, and connect."
      />
      <Section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {events.map((event) => (
          <GlassCard key={event.title}>
            <span className="rounded-[8px] bg-accent/10 px-3 py-1 text-xs font-black text-accent">
              {event.type}
            </span>
            <h2 className="mt-5 text-2xl font-black">{event.title}</h2>
            <p className="mt-3 flex items-center gap-2 text-sm font-bold text-muted-foreground">
              <CalendarDays aria-hidden className="size-4 text-primary" />
              {event.date}
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm font-bold text-muted-foreground">
              <MapPin aria-hidden className="size-4 text-primary" />
              {event.location}
            </p>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">{event.summary}</p>
            <ButtonLink href="/contact" variant="secondary" className="mt-5 w-full">
              Ask about this event
            </ButtonLink>
          </GlassCard>
        ))}
      </Section>
    </>
  );
}
