import { ResultSearch } from "@/components/result-search";
import { PageHero, Section } from "@/components/ui/section";
import { makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "Results",
  path: "/results",
  description: "Search GCTI student results by roll number.",
});

export default function ResultsPage() {
  return (
    <>
      <PageHero
        eyebrow="Results"
        title="Student result search."
        description="Enter a roll number to view assessment status, grade, and score."
      />
      <Section>
        <ResultSearch />
      </Section>
    </>
  );
}
