"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar } from "lucide-react";
import { clinicConfig } from "@/config/clinic";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.36, delay: delay * 0.5, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-[600px] w-full items-center overflow-hidden bg-gradient-to-br from-[#F7FCFD] via-[#EEF9FB] to-[#D4F0F7] lg:min-h-[680px]"
    >
      {/* Full-bleed luxury clinic reception background (desktop & large tablets) */}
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
        {/* Subtle left-side readability veil preserving the right-side clinic interior */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7FCFD]/95 via-[#EEF9FB]/68 via-45% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#ECF8FA]/70 via-transparent to-[#F7FCFD]/30" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-10 pb-20 sm:px-6 sm:pt-12 sm:pb-24 lg:px-8 lg:pt-14 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Content Column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.p
              {...fadeProps(0)}
              className="text-xs font-bold uppercase tracking-[0.16em] text-[#1F9B96] sm:text-[13px]"
            >
              YOUR SMILE, OUR PRIORITY
            </motion.p>

            <motion.h1
              {...fadeProps(0.06)}
              className="mt-3 text-[36px] font-bold leading-[1.08] tracking-tight text-[#0A274E] sm:text-[46px] lg:text-[52px] xl:text-[58px]"
            >
              <span className="block">Expert Dental Care</span>
              <span className="block text-[#133491]">You Can Trust</span>
            </motion.h1>

            <motion.p
              {...fadeProps(0.12)}
              className="mt-5 max-w-[490px] text-[15px] leading-relaxed text-[#466278] sm:text-[17px]"
            >
              Experience world-class dental treatments with our skilled team. From routine checkups
              to advanced dental surgeries, we are here to keep your smile healthy and beautiful.
            </motion.p>

            <motion.div
              {...fadeProps(0.16)}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/contact#book-appointment"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#0A274E] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(10,39,78,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#133491] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5ACCE0]"
              >
                <span>Book An Appointment</span>
                <Calendar className="h-4 w-4 text-[#5ACCE0]" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          {/* Mobile Clinic Reception Visual Card (hidden on md+ where full-bleed backdrop displays) */}
          <motion.div
            {...fadeProps(0.14)}
            className="md:hidden"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-[#CBE7EE] bg-white shadow-[0_14px_36px_rgba(10,39,78,0.12)]">
              <Image
                src="/images/hero/clinic-reception-original.jpg"
                alt="AB Dental Hospital reception and waiting lounge in HBR Layout, Bengaluru"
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
