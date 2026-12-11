"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { googleReviewsData, googleReviewSummary } from "@/data/testimonials";
import { clinicConfig } from "@/config/clinic";
import { MotionReveal } from "./MotionReveal";

function GoogleWordmark() {
  return (
    <span className="text-[19px] font-semibold tracking-tight" aria-label="Google">
      <span className="text-[#4285F4]">G</span>
      <span className="text-[#EA4335]">o</span>
      <span className="text-[#FBBC05]">o</span>
      <span className="text-[#4285F4]">g</span>
      <span className="text-[#34A853]">l</span>
      <span className="text-[#EA4335]">e</span>
    </span>
  );
}

export function TestimonialsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToCard = (index: number) => {
    const clamped = Math.max(0, Math.min(index, googleReviewsData.length - 1));
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({
        left: card.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const children = Array.from(track.children) as HTMLElement[];
    if (children.length === 0) return;

    let closestIdx = 0;
    let minDiff = Number.POSITIVE_INFINITY;
    children.forEach((child, idx) => {
      const diff = Math.abs(child.offsetLeft - track.scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  };

  return (
    <section
      id="testimonials"
      className="w-full overflow-hidden bg-[#ECF8FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Top Row: Left Eyebrow + Heading + Subtitle, Right Google 5.0/5 Card */}
        <MotionReveal>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1F9B96] sm:text-[13px]">
                REAL PATIENT EXPERIENCES
              </p>
              <h2 className="mt-2.5 text-[30px] font-bold leading-tight tracking-tight text-[#0A274E] sm:text-[38px] lg:text-[42px]">
                Your Trust. Our Commitment.
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#466278] sm:text-[17px]">
                Hear directly from our patients about their dental care experiences at{" "}
                {clinicConfig.name}.
              </p>
            </div>

            <div className="w-full shrink-0 rounded-2xl border border-[#DCEEF2] bg-white px-7 py-5 text-center shadow-[0_12px_32px_rgba(10,39,78,0.06)] sm:w-auto sm:min-w-[210px]">
              <GoogleWordmark />
              <p className="mt-1.5 text-[28px] font-bold leading-none text-[#0A274E]">
                {googleReviewSummary.averageRating} / 5
              </p>
              <div
                className="mt-2.5 flex items-center justify-center gap-1"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-2 text-xs font-medium text-[#466278] sm:text-[13px]">
                {googleReviewSummary.totalReviewsText}
              </p>
            </div>
          </div>
        </MotionReveal>

        {/* Horizontal Carousel: Crisp White Google Review Cards */}
        <div className="mt-10">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {googleReviewsData.map((item) => {
              const isExpanded = Boolean(expandedIds[item.id]);
              return (
                <article
                  key={item.id}
                  className="flex w-[88%] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#E2F0F4] bg-white p-6 shadow-[0_10px_28px_rgba(10,39,78,0.05)] transition-shadow duration-300 hover:shadow-[0_14px_36px_rgba(10,39,78,0.09)] sm:w-[48%] lg:w-[calc(33.333%-14px)]"
                >
                  <div>
                    {/* Card Header: Avatar + Name/Subtitle + Right Blue G */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DCEFF2] text-base font-semibold text-[#115D65]">
                          {item.patientName.charAt(0).toUpperCase()}
                        </span>
                        <div>
                          <p className="text-[15px] font-bold text-[#0A274E]">
                            {item.patientName}
                          </p>
                          <p className="text-xs text-[#5E768A]">Google reviewer</p>
                        </div>
                      </div>
                      <span
                        aria-label="Google review"
                        className="text-lg font-bold leading-none text-[#2B54A7]"
                      >
                        G
                      </span>
                    </div>

                    {/* Stars */}
                    <div
                      className="mt-4 flex items-center gap-1"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    {/* Review Quote */}
                    <p
                      className={`mt-3.5 text-[15px] leading-relaxed text-[#2C4257] ${
                        isExpanded ? "" : "line-clamp-3"
                      }`}
                    >
                      {item.quote}
                    </p>
                  </div>

                  {/* Read more / Show less toggle */}
                  <div className="mt-4 pt-1">
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      aria-expanded={isExpanded}
                      className="text-sm font-medium text-[#1F9B96] transition-colors hover:text-[#0A274E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F9B96]"
                    >
                      {isExpanded ? "Show less" : "Read more"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom Controls: Left CTA Button, Right Circular Prev/Next Arrows */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <a
              href={clinicConfig.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#0A274E] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#133491] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#133491]"
            >
              <span>Read All Google Reviews</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToCard(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous review"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4E7EE] bg-white text-[#0A274E] shadow-xs transition-all hover:border-[#0A274E] hover:bg-[#F4FBFD] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToCard(activeIndex + 1)}
                disabled={activeIndex === googleReviewsData.length - 1}
                aria-label="Next review"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0A274E] text-white shadow-sm transition-all hover:bg-[#133491] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
