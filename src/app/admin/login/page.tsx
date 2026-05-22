import { Suspense } from "react";
import { LoginForm } from "@/components/forms/login-form";
import { GlassCard, PageHero, Section } from "@/components/ui/section";
import { makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "Admin Login",
  path: "/admin/login",
  description: "Secure admin login for managing courses, students, admissions, notices, results, certificates, gallery, events, faculty, and fees.",
});

export default function AdminLoginPage() {
  return (
    <>
      <PageHero
        eyebrow="Admin login"
        title="Manage the institute platform."
        description="Admins can manage academics, admissions, records, messages, materials, certificates, and analytics."
      />
      <Section className="max-w-xl">
        <GlassCard>
          <Suspense fallback={null}>
            <LoginForm role="admin" />
          </Suspense>
        </GlassCard>
      </Section>
    </>
  );
}
