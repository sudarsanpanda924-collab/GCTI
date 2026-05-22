import { NoticeSearch } from "@/components/notice-search";
import { PageHero, Section } from "@/components/ui/section";
import { makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "Notice Board",
  path: "/notices",
  description: "Search latest GCTI announcements, student updates, and public notices.",
});

export default function NoticesPage() {
  return (
    <>
      <PageHero
        eyebrow="Notice board"
        title="Latest announcements and student updates."
        description="Search notices for admissions, assessments, certificate updates, workshops, and campus schedules."
      />
      <Section>
        <NoticeSearch />
      </Section>
    </>
  );
}
