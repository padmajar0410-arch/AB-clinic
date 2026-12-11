import Image from "next/image";
import { Check, Search } from "lucide-react";
import { equipmentData, type EquipmentItem } from "@/data/equipment";
import { MotionReveal } from "./MotionReveal";

function EquipmentIcon({ icon }: { icon: EquipmentItem["icon"] }) {
  const cls = "h-5 w-5 text-[#1F9B96]";
  switch (icon) {
    case "scan":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M4 16v2a2 2 0 0 0 2 2h2M16 20h2a2 2 0 0 0 2-2v-2"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M9.5 8.5c-1.2 0-2 .9-2 2.2 0 1 .4 1.9.7 2.8.2.8.4 1.9.8 2.2.3.2.6 0 .8-.7.2-.7.5-1.5.9-1.8.2-.2.8-.2 1 0 .4.3.7 1.1.9 1.8.2.7.5.9.8.7.4-.3.6-1.4.8-2.2.3-.9.7-1.8.7-2.8 0-1.3-.8-2.2-2-2.2-.7 0-1.2.3-1.6.3s-.9-.3-1.6-.3z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "radio":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M6.5 8.5a7.5 7.5 0 0 0 0 7M17.5 8.5a7.5 7.5 0 0 1 0 7M4 6a11 11 0 0 0 0 12M20 6a11 11 0 0 1 0 12"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M10.2 8.8c-.9 0-1.6.8-1.6 1.9 0 .8.3 1.6.6 2.4.2.6.4 1.5.7 1.7.3.2.5 0 .7-.6.2-.6.4-1.2.7-1.5.2-.1.7-.1.9 0 .3.3.5.9.7 1.5.2.6.4.8.7.6.3-.2.5-1.1.7-1.7.3-.8.6-1.6.6-2.4 0-1.1-.7-1.9-1.6-1.9-.6 0-1 .3-1.4.3s-.8-.3-1.7-.3z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "glasses":
      return <Search className="h-5 w-5 text-[#0A274E]" aria-hidden="true" />;
    case "smartphone":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <path
            d="M12 10L7.5 4.8A8.5 8.5 0 0 0 3.5 12H10M12 10l4.5-5.2A8.5 8.5 0 0 1 20.5 12H14M12 14l-3.8 5.8a8.5 8.5 0 0 0 7.6 0L12 14z"
            fill="currentColor"
            opacity="0.88"
          />
        </svg>
      );
  }
}

export function EquipmentSection() {
  return (
    <section
      id="equipments"
      className="relative w-full overflow-hidden border-t border-[#D8F1F4] bg-gradient-to-b from-[#F4FBFD] via-[#ECF8FA] to-[#E2F3F8] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle decorative light-blue background curves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#D6F0F6]/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#CFEBF3]/55 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Top Header matching reference image */}
        <MotionReveal className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="hidden h-px w-14 bg-[#1F9B96]/55 sm:inline-block"
            />
            <span className="inline-block rounded-full bg-[#0A274E] px-5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-xs">
              ADVANCED DENTAL TECHNOLOGY
            </span>
            <span
              aria-hidden="true"
              className="hidden h-px w-14 bg-[#1F9B96]/55 sm:inline-block"
            />
          </div>

          <h2 className="mt-4 text-[32px] font-bold leading-tight tracking-tight text-[#0A274E] sm:text-[38px] lg:text-[42px]">
            Our Dental Equipment
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#355068] sm:text-[16px]">
            Modern, precise and patient-friendly technology for accurate diagnosis and effective
            treatment.
          </p>
        </MotionReveal>

        {/* 4-Column Equipment Cards Grid */}
        <div className="mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {equipmentData.map((item, idx) => (
            <MotionReveal key={item.id} delay={idx * 0.06} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#DCEFF4] border-b-[4px] border-b-[#1F9B96] bg-white shadow-[0_14px_34px_rgba(10,39,78,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(10,39,78,0.12)]">
                {/* Clean framed top image */}
                <div className="p-3 pb-0">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#ECF8FA]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-4 pt-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E3F4F8]">
                        <EquipmentIcon icon={item.icon} />
                      </span>
                      <span className="h-6 w-px bg-[#CBE5EC]" aria-hidden="true" />
                      <h3 className="text-[17px] font-bold tracking-tight text-[#0A274E]">
                        {item.name}
                      </h3>
                    </div>

                    <p className="mt-3 text-[13.5px] leading-snug text-[#355068]">
                      {item.shortDescription}
                    </p>
                  </div>

                  {item.features[0] ? (
                    <div className="mt-4 flex items-start gap-2.5 text-[13px] font-medium leading-snug text-[#0A274E]">
                      <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#1F9B96] text-white">
                        <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                      </span>
                      <span>{item.features[0]}</span>
                    </div>
                  ) : null}
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
