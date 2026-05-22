import { GraduationCap } from "lucide-react";
import { GlassCard, PageHero, Section } from "@/components/ui/section";
import { faculty } from "@/lib/data";
import { initials, makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "Faculty",
  path: "/faculty",
  description: "Meet GCTI instructors and mentors with practical training experience.",
});

export default function FacultyPage() {
  return (
    <>
      <PageHero
        eyebrow="Faculty"
        title="Instructor profiles with practical teaching experience."
        description="Every program is guided by mentors who combine classroom structure, lab practice, and career-focused feedback."
      />
      <Section className="grid gap-5 md:grid-cols-2">
        {faculty.map((member) => (
          <GlassCard key={member.name}>
            <div className="flex items-start gap-4">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-[8px] bg-primary/10 text-xl font-black text-primary">
                {initials(member.name)}
              </div>
              <div>
                <h2 className="text-2xl font-black">{member.name}</h2>
                <p className="mt-1 font-bold text-accent">{member.title}</p>
                <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                  <GraduationCap aria-hidden className="size-4 text-primary" />
                  {member.qualification}
                </p>
              </div>
            </div>
            <div className="mt-5 grid gap-3 rounded-[8px] bg-background p-4 text-sm">
              <p><span className="font-black">Experience:</span> {member.experience}</p>
              <p><span className="font-black">Focus:</span> {member.focus}</p>
            </div>
          </GlassCard>
        ))}
      </Section>
    </>
  );
}
