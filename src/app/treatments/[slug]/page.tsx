import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { treatmentsData, getTreatmentBySlug } from "@/data/treatments";
import { createPageMetadata, getBreadcrumbJsonLd, seoConfig } from "@/config/seo";
import { clinicConfig } from "@/config/clinic";
import { TreatmentVectorIcon } from "@/components/TreatmentIcons";

interface TreatmentPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return treatmentsData.map((treatment) => ({
    slug: treatment.slug,
  }));
}

export async function generateMetadata({
  params,
}: TreatmentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) {
    return createPageMetadata({
      title: "Treatment Not Found",
      description: "Requested dental treatment page at AB Dental Hospital.",
      path: `/treatments/${slug}`,
    });
  }

  return createPageMetadata({
    title: `${treatment.title} in HBR Layout, Bangalore`,
    description: `${treatment.heroSummary} Learn about ${treatment.title.toLowerCase()} consultations at AB Dental Hospital in HBR Layout, Bangalore.`,
    path: `/treatments/${treatment.slug}`,
  });
}

export default async function TreatmentDetailPage({ params }: TreatmentPageProps) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);

  if (!treatment) {
    notFound();
  }

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", url: `${seoConfig.siteUrl}/` },
    { name: "Treatments", url: `${seoConfig.siteUrl}/#treatments` },
    { name: treatment.title, url: `${seoConfig.siteUrl}/treatments/${treatment.slug}` },
  ]);

  const relatedTreatments = treatmentsData
    .filter((item) => item.slug !== treatment.slug)
    .slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Dark Navy Page Header */}
      <section className="w-full bg-[#0A274E] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Link
            href="/#treatments"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5ACCE0] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Smile Solutions Hub</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[#5ACCE0]/40 bg-[#0E325E] px-3.5 py-1 text-xs font-bold tracking-wider text-[#5ACCE0]">
                  TREATMENT {treatment.number}
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[44px]">
                {treatment.title}
              </h1>

              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#D8EEF2] sm:text-[17px]">
                {treatment.heroSummary}
              </p>

              <div className="mt-6 flex flex-wrap gap-3.5">
                <Link
                  href="/#contact"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#5ACCE0] px-6 py-3 text-sm font-semibold text-[#082246] transition-colors hover:bg-white"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="inline-flex items-center rounded-full border border-white/15 bg-[#0E325E] px-4 py-2.5 text-xs font-medium text-[#D8EEF2]">
                  {clinicConfig.name} — {clinicConfig.city}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center rounded-2xl border border-[#5ACCE0]/30 bg-white p-8 shadow-xl">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#ECF8FA]">
                  <TreatmentVectorIcon icon={treatment.iconKey} />
                </div>
                <p className="mt-4 text-center text-base font-bold text-[#0A274E]">
                  {treatment.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content on Ice-Blue Background */}
      <section className="w-full bg-[#ECF8FA] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div className="rounded-2xl border border-[#D8F1F4] bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-2xl font-bold text-[#0A274E]">Clinical Overview</h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-[#466278]">
                  {treatment.overview}
                </p>
              </div>

              <div className="rounded-2xl border border-[#D8F1F4] bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-2xl font-bold text-[#0A274E]">
                  When Is This Consultation Helpful?
                </h2>
                <ul className="mt-4 space-y-3">
                  {treatment.indications.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[#466278]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#1F9B96]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#0E325E] p-6 text-white shadow-md sm:p-8">
                <h2 className="text-2xl font-bold text-white">Typical Consultation Pathway</h2>
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
                  {treatment.processSteps.map((step, index) => (
                    <div
                      key={step.title}
                      className="rounded-xl border border-white/10 bg-[#0A274E] p-4"
                    >
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#5ACCE0] text-xs font-bold text-[#082246]">
                        {index + 1}
                      </span>
                      <h3 className="mt-3 text-base font-bold text-white">{step.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#D8EEF2]">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl bg-[#0A274E] p-6 text-white shadow-md">
                <h3 className="text-xl font-bold text-white">Schedule an Assessment</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D8EEF2]">
                  Visit AB Dental Hospital at {clinicConfig.address.full}.
                </p>
                <p className="mt-3 text-xs text-[#5ACCE0]">
                  Timings: {clinicConfig.contact.timings}
                </p>
                <Link
                  href="/#contact"
                  className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#5ACCE0] px-5 py-3 text-sm font-semibold text-[#082246] transition-colors hover:bg-white"
                >
                  <span>Request Appointment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-2xl border border-[#D8F1F4] bg-white p-6 shadow-sm">
                <h3 className="text-lg font-bold text-[#0A274E]">Other Treatments</h3>
                <ul className="mt-4 space-y-2.5">
                  {relatedTreatments.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/treatments/${item.slug}`}
                        className="flex items-center justify-between rounded-xl border border-[#ECF8FA] bg-[#ECF8FA]/55 px-4 py-3 text-sm font-semibold text-[#0A274E] transition-colors hover:border-[#5ACCE0] hover:bg-[#ECF8FA]"
                      >
                        <span>{item.title}</span>
                        <ArrowRight className="h-4 w-4 text-[#1F9B96]" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
