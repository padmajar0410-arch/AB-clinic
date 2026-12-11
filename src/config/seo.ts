import type { Metadata } from "next";
import { clinicConfig, isPlaceholder } from "./clinic";

export const seoConfig = {
  siteUrl: clinicConfig.domain,
  siteName: clinicConfig.name,
  defaultTitle: "AB Dental Hospital | Expert Dental Care You Can Trust",
  titleTemplate: "%s | AB Dental Hospital",
  defaultDescription:
    "Explore comprehensive dental care at AB Dental Hospital in Bengaluru. Meet Dr. Abhishek Kumar, view treatment solutions, and book an appointment.",
  keywords: [
    "AB Dental Hospital",
    "Dental Hospital in Bengaluru",
    "Dental Clinic in Bangalore",
    "Dr. Abhishek Kumar Dentist",
    "Root Canal Treatment Bangalore",
    "Dental Implants Bangalore",
  ],
};

export function createPageMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const canonicalUrl = `${seoConfig.siteUrl}${path === "/" ? "/" : path}`;

  return {
    title,
    description,
    keywords: seoConfig.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: seoConfig.siteName,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function getClinicJsonLd() {
  const phone = !isPlaceholder(clinicConfig.contact.phone) ? clinicConfig.contact.phone : undefined;
  const email = !isPlaceholder(clinicConfig.contact.email) ? clinicConfig.contact.email : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: clinicConfig.name,
    url: `${seoConfig.siteUrl}/`,
    ...(phone ? { telephone: phone } : {}),
    ...(email ? { email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: clinicConfig.address.full,
      addressLocality: clinicConfig.city,
      addressRegion: clinicConfig.state,
      postalCode: clinicConfig.postalCode,
      addressCountry: "IN",
    },
    hasMap: clinicConfig.contact.googleMapsUrl,
    openingHours: "Mo-Su 00:00-23:59",
  };
}

export function getBreadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
