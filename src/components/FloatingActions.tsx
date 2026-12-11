"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Phone } from "lucide-react";
import {
  clinicConfig,
  getVerifiedTelHref,
  getVerifiedWhatsAppHref,
} from "@/config/clinic";

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.02c-.24.68-1.39 1.3-1.93 1.38-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.02.89 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.65-.08.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.49.22.56.35.08.13.08.73-.16 1.41z" />
    </svg>
  );
}

export function FloatingActions() {
  const prefersReducedMotion = useReducedMotion();
  const [showBackToTop, setShowBackToTop] = useState(false);

  const telHref = getVerifiedTelHref(clinicConfig.contact.phone);
  const waHref = getVerifiedWhatsAppHref(
    clinicConfig.contact.whatsapp,
    "Hello, I would like to book a dental appointment at AB Dental Hospital."
  );

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <>
      {/* Bottom-left: Green WhatsApp button */}
      <div className="fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6">
        {waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message AB Dental Hospital on WhatsApp"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_22px_rgba(37,211,102,0.4)] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5ACCE0] sm:h-13 sm:w-13"
          >
            <WhatsAppIcon />
          </a>
        ) : (
          <Link
            href="/#contact"
            aria-label="Appointment & WhatsApp enquiry (WhatsApp verification pending)"
            title="WhatsApp number pending verification ([WHATSAPP_NUMBER]) — click to book via form"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_22px_rgba(37,211,102,0.35)] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5ACCE0] sm:h-13 sm:w-13"
          >
            <WhatsAppIcon />
          </Link>
        )}
      </div>

      {/* Bottom-right: Back-to-top above Cyan Phone button */}
      <div className="fixed right-4 bottom-4 z-40 flex flex-col items-center gap-3 sm:right-6 sm:bottom-6">
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              onClick={scrollToTop}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 8 }}
              transition={{ duration: 0.25 }}
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#082246] text-white shadow-lg transition-colors hover:bg-[#1F9B96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5ACCE0]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>

        {telHref ? (
          <a
            href={telHref}
            aria-label="Call AB Dental Hospital"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#5ACCE0] text-[#082246] shadow-[0_8px_22px_rgba(90,204,224,0.42)] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#082246] sm:h-13 sm:w-13"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
        ) : (
          <Link
            href="/#contact"
            aria-label="Book appointment (clinic phone pending verification)"
            title="Clinic phone pending verification ([CLINIC_PHONE]) — click to book via form"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#5ACCE0] text-[#082246] shadow-[0_8px_22px_rgba(90,204,224,0.4)] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#082246] sm:h-13 sm:w-13"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </>
  );
}
