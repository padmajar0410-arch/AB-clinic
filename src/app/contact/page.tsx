import type { Metadata } from "next";
import Image from "next/image";
import { createPageMetadata, getBreadcrumbJsonLd, getClinicJsonLd, seoConfig } from "@/config/seo";
import { ContactHero } from "@/components/ContactHero";
import { AppointmentForm } from "@/components/AppointmentForm";
import { ContactBento } from "@/components/ContactBento";

export const metadata: Metadata = createPageMetadata({
  title: "Contact & Appointments",
  description:
    "Book an appointment, view clinic timings, call or chat on WhatsApp, and get directions to AB Dental Hospital in HBR Layout, Bengaluru.",
  path: "/contact",
});

export default function ContactPage() {
  const clinicJsonLd = getClinicJsonLd();
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", url: `${seoConfig.siteUrl}/` },
    { name: "Contact & Appointments", url: `${seoConfig.siteUrl}/contact` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <ContactHero />

      <section
        aria-label="Appointment booking and clinic details"
        className="relative w-full overflow-hidden bg-[#EAF4FB] pt-6 pb-16 sm:pt-8 sm:pb-20 lg:pb-24"
      >
        {/* Matching soft-focus clinic interior backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <Image
            src="/images/hero/contact-section-bg.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#ECF8FA]/85 via-[#ECF6FD]/58 to-[#DFEFFA]/85" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-7">
            <div className="lg:col-span-5">
              <AppointmentForm />
            </div>
            <div className="lg:col-span-7">
              <ContactBento />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
