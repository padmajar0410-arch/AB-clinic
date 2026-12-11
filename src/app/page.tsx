import type { Metadata } from "next";
import { createPageMetadata, getClinicJsonLd, seoConfig } from "@/config/seo";
import { Hero } from "@/components/Hero";
import { WaveDivider } from "@/components/WaveDivider";
import { TrustHighlights } from "@/components/TrustHighlights";
import { AboutSection } from "@/components/AboutSection";
import { DoctorsSection } from "@/components/DoctorsSection";
import { TreatmentsSection } from "@/components/TreatmentsSection";
import { GalleryCarousel } from "@/components/GalleryCarousel";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { EquipmentSection } from "@/components/EquipmentSection";
import { FAQSection } from "@/components/FAQSection";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = createPageMetadata({
  title: seoConfig.defaultTitle,
  description: seoConfig.defaultDescription,
  path: "/",
});

export default function HomePage() {
  const jsonLd = getClinicJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <WaveDivider />
      <TrustHighlights />
      <AboutSection />
      <DoctorsSection />
      <TreatmentsSection />
      <GalleryCarousel />
      <TestimonialsCarousel />
      <EquipmentSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
