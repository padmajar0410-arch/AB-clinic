"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { faqsData } from "@/data/faqs";
import { MotionReveal } from "./MotionReveal";

export function FAQSection() {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(faqsData[0]?.id ?? null);

  return (
    <section
      id="faqs"
      className="w-full bg-[#ECF8FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
        <MotionReveal className="text-center">
          <span className="inline-block rounded-full bg-[#0A274E] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
            PATIENT INFORMATION
          </span>
          <h2 className="mt-4 text-[32px] font-bold leading-tight tracking-tight text-[#0A274E] sm:text-[38px] lg:text-[40px]">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#466278] sm:text-[17px]">
            Helpful answers regarding appointments, consultations, and visiting AB Dental
            Hospital.
          </p>
        </MotionReveal>

        <div className="mt-10 space-y-3.5">
          {faqsData.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <MotionReveal key={faq.id} delay={idx * 0.04}>
                <div
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isOpen
                      ? "border-[#5ACCE0]/60 bg-[#0E325E] text-white shadow-[0_12px_28px_rgba(10,39,78,0.14)]"
                      : "border-[#D8F1F4] bg-white text-[#0A274E] shadow-sm hover:border-[#1F9B96]/35"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                  >
                    <span className="text-[15.5px] font-semibold leading-snug sm:text-[17px]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? "bg-[#5ACCE0] text-[#082246]"
                          : "bg-[#ECF8FA] text-[#0A274E]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${faq.id}`}
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/10 px-5 pt-3 pb-5 text-[14.5px] leading-relaxed text-[#D8EEF2] sm:px-6 sm:text-[15px]">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
