"use client";

import { useEffect, useState, useRef, type TouchEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryData, type GalleryItem } from "@/data/gallery";
import { MotionReveal } from "./MotionReveal";

export function GalleryCarousel() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const touchStartX = useRef<number | null>(null);

  const total = galleryData.length;
  const activeItem = galleryData[activeIndex];

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxItem(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  // Compute the 3 visible arch cards centered on activeIndex
  const visibleOffsets = [-1, 0, 1];

  return (
    <section
      id="gallery"
      className="w-full bg-[#0A274E] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <MotionReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#5ACCE0]/35 bg-[#0E325E] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#5ACCE0]">
            SMILE GALLERY
          </span>
          <h2 className="mt-4 text-[32px] font-bold leading-tight tracking-tight text-white sm:text-[38px] lg:text-[40px]">
            Smile Gallery
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#D8EEF2] sm:text-[17px]">
            A closer look at our dental care environment and patient-focused approach.
          </p>
        </MotionReveal>

        {/* Full-screen square gallery grid, swipeable */}
        </div>

        <div
          className="mt-12 w-full"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="grid w-full grid-cols-1 gap-2 md:grid-cols-3 md:gap-3">
            {visibleOffsets.map((offset) => {
              const itemIndex = (activeIndex + offset + total) % total;
              const item = galleryData[itemIndex];
              const isCenter = offset === 0;

              return (
                <motion.div
                  key={`${item.id}-${offset}`}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0.8 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={isCenter ? "block" : "hidden md:block"}
                >
                  <button
                    type="button"
                    onClick={() =>
                      isCenter ? setLightboxItem(item) : setActiveIndex(itemIndex)
                    }
                    aria-label={
                      isCenter
                        ? `Open preview for ${item.title}`
                        : `Select ${item.title}`
                    }
                    className={`group relative block aspect-square w-full overflow-hidden rounded-none border-2 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5ACCE0] ${
                      isCenter
                        ? "border-[#5ACCE0] shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
                        : "border-transparent opacity-75 hover:border-[#5ACCE0]/50 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#081C2E]/85 via-transparent to-transparent"
                    />
                    <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#082246]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#5ACCE0]">
                        {item.category}
                      </span>
                      {isCenter && (
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-colors group-hover:bg-[#5ACCE0] group-hover:text-[#082246]">
                          <Expand className="h-4 w-4" aria-hidden="true" />
                        </span>
                      )}
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>

          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">

          {/* Active Image Details & Navigation Controls */}
          <div className="mx-auto mt-9 max-w-2xl text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  {activeItem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D8EEF2] sm:text-[15px]">
                  {activeItem.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous gallery item"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0E325E] text-white transition-colors hover:border-[#5ACCE0] hover:bg-[#5ACCE0] hover:text-[#082246]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Gallery slides">
                {galleryData.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`View ${item.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? "w-8 bg-[#5ACCE0]"
                        : "w-2.5 bg-white/30 hover:bg-white/55"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next gallery item"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0E325E] text-white transition-colors hover:border-[#5ACCE0] hover:bg-[#5ACCE0] hover:text-[#082246]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061524]/88 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#5ACCE0]/35 bg-[#0A274E] p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close gallery preview"
                className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#082246]/90 text-white transition-colors hover:bg-[#5ACCE0] hover:text-[#082246]"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#0E325E]">
                <Image
                  src={lightboxItem.image}
                  alt={lightboxItem.imageAlt}
                  fill
                  sizes="512px"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 px-2 pb-1 text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5ACCE0]">
                  {lightboxItem.category}
                </p>
                <h3 className="mt-1 text-lg font-bold text-white">{lightboxItem.title}</h3>
                <p className="mt-1.5 text-sm text-[#D8EEF2]">{lightboxItem.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
