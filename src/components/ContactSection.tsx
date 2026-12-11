import Image from "next/image";
import { MotionReveal } from "./MotionReveal";
import { AppointmentForm } from "./AppointmentForm";
import { ContactBento } from "./ContactBento";

function ToothBadgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-3.5 w-3.5 text-white"
      aria-hidden="true"
    >
      <path
        d="M8.5 4.5C6.1 4.5 4.5 6.4 4.5 9.1c0 2.1.8 4 1.4 5.9.5 1.6.9 3.9 1.6 4.5.6.5 1.3-.1 1.7-1.5.4-1.4 1-3.1 1.8-3.7.5-.3 1.5-.3 2 0 .8.6 1.4 2.3 1.8 3.7.4 1.4 1.1 2 1.7 1.5.7-.6 1.1-2.9 1.6-4.5.6-1.9 1.4-3.8 1.4-5.9 0-2.7-1.6-4.6-4-4.6-1.4 0-2.5.6-3.5.6s-2.1-.6-3.5-.6z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-[#EAF4FB] py-16 sm:py-20 lg:py-24"
    >
      {/* Full-bleed soft-focus clinic interior backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/hero/contact-section-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#EAF5FC]/78 via-[#ECF6FD]/58 to-[#DFEFFA]/82" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <MotionReveal className="mx-auto mb-10 max-w-2xl text-center lg:mb-12">
          {/* Pill badge with flanking hairline rules matching reference */}
          <div className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="hidden h-px w-16 bg-[#C2DCEB] sm:inline-block"
            />
            <span className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-[#DCEEF8]/90 px-4 py-1.5 text-xs font-bold tracking-wide text-[#0A274E] shadow-2xs backdrop-blur-xs">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#2A72B5]">
                <ToothBadgeIcon />
              </span>
              <span>Contact Us</span>
            </span>
            <span
              aria-hidden="true"
              className="hidden h-px w-16 bg-[#C2DCEB] sm:inline-block"
            />
          </div>

          <h2 className="mt-4 text-[32px] leading-tight tracking-tight text-[#0A274E] sm:text-[38px] lg:text-[42px]">
            <span className="font-normal">Visit </span>
            <span className="font-bold">AB Dental Hospital</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#38536B] sm:text-[16px]">
            Book an appointment, get directions, or reach out to our friendly team for expert
            dental care.
          </p>
        </MotionReveal>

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
  );
}
