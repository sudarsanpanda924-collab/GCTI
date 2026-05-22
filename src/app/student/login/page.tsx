import { Suspense } from "react";
import { LoginForm } from "@/components/forms/login-form";
import { GlassCard, PageHero, Section } from "@/components/ui/section";
import { makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "Student Login",
  path: "/student/login",
  description: "Secure student login for profile, progress, notices, results, certificates, fees, attendance, and study materials.",
});

export default function StudentLoginPage() {
  return (
    <>
      <PageHero
        eyebrow="Student login"
        title="Access your learning dashboard."
        description="Students can view enrolled courses, progress, notices, results, certificates, fee status, attendance, assignments, and study materials."
      />
      <Section className="max-w-xl">
        <GlassCard>
          <Suspense fallback={null}>
            <LoginForm role="student" />
          </Suspense>
        </GlassCard>
      </Section>
    </>
  );
}
