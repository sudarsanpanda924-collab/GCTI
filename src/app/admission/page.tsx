import { AdmissionForm } from "@/components/forms/admission-form";
import { GlassCard, PageHero, Section } from "@/components/ui/section";
import { makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "Online Admission",
  path: "/admission",
  description: "Apply online to GCTI with full admission form and Supabase uploads.",
});

export default function AdmissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Online admission"
        title="Apply to GCTI from anywhere."
        description="Submit student details, select a course, and upload required documents through the secure admission form."
      />
      <Section className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="space-y-5">
          {[
            ["Documents", "Passport photo and Aadhaar upload are required."],
            ["Review", "The admission team verifies details and contacts applicants."],
            ["Student ID", "Approved admissions can receive generated student IDs."],
            ["Dashboard", "Students can access progress, resources, fees, notices, and certificates."],
          ].map(([title, body]) => (
            <GlassCard key={title}>
              <h2 className="text-xl font-black">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
            </GlassCard>
          ))}
        </div>
        <GlassCard>
          <AdmissionForm />
        </GlassCard>
      </Section>
    </>
  );
}
