import { treatmentsData } from "@/data/treatments";
import { TreatmentCard } from "./TreatmentCard";
import { MotionReveal } from "./MotionReveal";

export function TreatmentsSection() {
  return (
    <section
      id="treatments"
      className="relative w-full overflow-hidden border-t border-[#D8F1F4] bg-gradient-to-b from-[#ECF8FA] via-[#F7FCFD] to-[#ECF8FA] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle decorative tooth outline in top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 right-8 hidden opacity-45 md:block lg:right-16"
      >
        <svg viewBox="0 0 120 120" fill="none" className="h-28 w-28">
          <path
            d="M38 18c-12 0-20 9.5-20 22 0 15 6.8 30 12 48 1.5 5 7 5 8.8 0l7.2-19c2-5.5 7-5.5 9 0l7.2 19c1.8 5 7.3 5 8.8 0 5.2-18 12-33 12-48 0-12.5-8-22-20-22-6.5 0-10.5 3.2-12.5 3.2S44.5 18 38 18Z"
            stroke="#5ACCE0"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M36 30c3-4 8-5 12-3"
            stroke="#1F9B96"
            strokeOpacity="0.45"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <MotionReveal className="max-w-xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1F9B96]">
            OUR TREATMENTS
          </p>
          <h2 className="mt-2.5 text-[30px] font-bold leading-[1.16] tracking-tight text-[#0A274E] sm:text-[36px] lg:text-[40px]">
            Personalised Treatments Across Every Dental Specialty
          </h2>
          <div className="mt-4 h-1 w-12 rounded-full bg-[#1F9B96]" aria-hidden="true" />
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {treatmentsData.map((treatment, index) => (
            <MotionReveal key={treatment.slug} delay={index * 0.03}>
              <TreatmentCard treatment={treatment} />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
