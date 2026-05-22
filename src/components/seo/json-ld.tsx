import { absoluteUrl, instituteName, siteDescription } from "@/lib/utils";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: instituteName,
    url: absoluteUrl(),
    description: siteDescription,
    email: "admissions@gcti.edu.in",
    telephone: "+91-98765-43210",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Main Road",
      addressRegion: "Odisha",
      addressCountry: "IN",
    },
    sameAs: [absoluteUrl("/courses"), absoluteUrl("/admission")],
  };

  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
