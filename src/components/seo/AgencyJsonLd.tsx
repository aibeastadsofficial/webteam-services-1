import type { SiteSettings } from "@/types/agency";

export function AgencyJsonLd({ settings }: { settings: SiteSettings }) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: settings.agencyName,
    description: settings.seoDescription,
    url: baseUrl,
    email: settings.contactEmail,
    telephone: settings.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.officeAddress,
      addressLocality: settings.city,
      addressCountry: settings.country,
    },
    sameAs: Object.values(settings.socialLinks).filter(Boolean),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
