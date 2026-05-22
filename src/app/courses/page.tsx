import { CourseBrowser } from "@/components/course-browser";
import { PageHero, Section } from "@/components/ui/section";
import { makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "Courses",
  path: "/courses",
  description: "Search and filter GCTI computer training courses by category, duration, fees, and career path.",
});

export default function CoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="Courses"
        title="Find the right computer training path."
        description="Search certificates, diplomas, design, accounting, analytics, networking, and programming courses."
      />
      <Section>
        <CourseBrowser />
      </Section>
    </>
  );
}
