"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { clinicConfig } from "@/config/clinic";

export function ContactHero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.36, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      aria-label="Contact AB Dental Hospital"
      className="relative overflow-hidden bg-gradient-to-br from-[#F7FCFD] via-[#EEF9FB] to-[#DCF2F8]"
    >
      {/* Right-side original clinic photography with seamless light-blue architectural blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden md:block"
      >
        <Image
          src={clinicConfig.media.heroBackgroundImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7FCFD]/95 via-[#EEF9FB]/65 via-45% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#ECF8FA] via-transparent to-[#F7FCFD]/30" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-14 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <motion.div
              {...fadeProps(0)}
              className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1F9B96] sm:text-xs"
            >
              <span className="h-px w-6 bg-[#1F9B96]/60" aria-hidden="true" />
              <span>WE&apos;RE HERE FOR YOUR SMILE</span>
              <span className="h-px w-6 bg-[#1F9B96]/60" aria-hidden="true" />
            </motion.div>

            <motion.h1
              {...fadeProps(0.06)}
              className="mt-3.5 text-[36px] font-bold leading-[1.08] tracking-tight text-[#0A274E] sm:text-[46px] lg:text-[54px]"
            >
              Your Next <span className="text-[#133491]">Smile</span>
              <br />
              Starts Here.
            </motion.h1>

            <motion.p
              {...fadeProps(0.12)}
              className="mt-4 max-w-[490px] text-[15px] leading-relaxed text-[#466278] sm:text-[17px]"
            >
              Book an appointment, get directions, or reach out to our friendly team. We&apos;re
              here to help you with expert dental care at {clinicConfig.name}.
            </motion.p>
          </div>

          {/* Mobile clinic reception preview */}
          <motion.div {...fadeProps(0.1)} className="md:hidden">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[22px] border border-[#D4EEF4] bg-white shadow-[0_14px_36px_rgba(10,39,78,0.1)]">
              <Image
                src="/images/hero/clinic-reception-original.jpg"
                alt="AB Dental Hospital reception and clinic interior in Bengaluru"
                fill
                priority
                sizes="94vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A274E]/25 via-transparent to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
