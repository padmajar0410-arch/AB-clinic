import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import {
  clinicConfig,
  getVerifiedTelHref,
  getVerifiedWhatsAppHref,
} from "@/config/clinic";
import { MotionReveal } from "./MotionReveal";

export function UrgentCareCTA() {
  const telHref = getVerifiedTelHref(clinicConfig.contact.phone);
  const waHref = getVerifiedWhatsAppHref(
    clinicConfig.contact.whatsapp,
    "Hello AB Dental Hospital, I need quick dental guidance."
  );

  return (
    <MotionReveal delay={0.1}>
      <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-[20px] bg-gradient-to-r from-[#0A274E] via-[#0E325E] to-[#1F9B96] p-6 text-white shadow-[0_14px_36px_rgba(10,39,78,0.18)] sm:p-8 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            Need Urgent Dental Care or Quick Guidance?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#D8EEF2]">
            Reach our dental team directly at {clinicConfig.contact.phoneDisplay} for urgent
            guidance or consultation scheduling.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          {telHref ? (
            <a
              href={telHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0A274E] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ECF8FA]"
            >
              <Phone className="h-4 w-4 text-[#1F9B96]" aria-hidden="true" />
              <span>Call Now ({clinicConfig.contact.phoneDisplay})</span>
            </a>
          ) : (
            <Link
              href="/#contact"
              aria-disabled="true"
              title="Phone number verification pending: [CLINIC_PHONE]"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-[#0A274E] opacity-85 transition-opacity hover:opacity-100"
            >
              <Phone className="h-4 w-4 text-[#1F9B96]" aria-hidden="true" />
              <span>Call Now</span>
            </Link>
          )}

          {waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#5ACCE0] px-6 py-3 text-sm font-semibold text-[#082246] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          ) : (
            <Link
              href="/#contact"
              title="Book via appointment form"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#5ACCE0]/90 px-6 py-3 text-sm font-semibold text-[#082246] transition-colors hover:bg-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book Consultation</span>
            </Link>
          )}
        </div>
      </div>
    </MotionReveal>
  );
}
