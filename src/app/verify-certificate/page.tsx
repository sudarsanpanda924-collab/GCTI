import { CertificateVerifier } from "@/components/certificate-verifier";
import { PageHero, Section } from "@/components/ui/section";
import { makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "Certificate Verification",
  path: "/verify-certificate",
  description: "Verify GCTI certificates using a certificate ID and QR verification workflow.",
});

export default function CertificateVerificationPage() {
  return (
    <>
      <PageHero
        eyebrow="Certificate verification"
        title="Verify digital certificates with confidence."
        description="Search by certificate ID to confirm student name, course, issue date, and status."
      />
      <Section>
        <CertificateVerifier />
      </Section>
    </>
  );
}
