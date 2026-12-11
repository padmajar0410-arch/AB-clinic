"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Calendar, Menu, X } from "lucide-react";
import { navItems } from "@/config/navigation";
import { ClinicLogo } from "./ClinicLogo";

export function Navbar() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sectionIds = navItems.map((item) => item.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isNavItemActive = (sectionId: string) => {
    if (pathname === "/contact" && sectionId === "contact") return true;
    if (pathname.startsWith("/treatments") && sectionId === "treatments") return true;
    if (pathname === "/" && activeSection === sectionId) return true;
    return false;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-[#F4FBFD]/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled
          ? "border-b border-[#D8F1F4] shadow-[0_6px_24px_rgba(10,39,78,0.08)]"
          : "border-b border-[#D8F1F4]/60"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="shrink-0">
          <ClinicLogo />
        </div>

        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1.5">
          {navItems.map((item) => {
            const active = isNavItemActive(item.sectionId);
            return (
              <Link
                key={item.sectionId}
                href={item.href}
                className={`relative rounded-full px-2 py-1.5 text-[12.5px] font-semibold whitespace-nowrap transition-colors duration-200 xl:px-3 xl:text-sm ${
                  active
                    ? "bg-[#D8F1F4] text-[#0A274E]"
                    : "text-[#0A274E]/80 hover:bg-[#ECF8FA] hover:text-[#1F9B96]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <Link
            href="/contact#book-appointment"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0A274E] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(10,39,78,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#133491] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#133491]"
          >
            <Calendar className="h-4 w-4 text-[#5ACCE0]" aria-hidden="true" />
            <span>Book Appointment</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#0A274E]/15 bg-white text-[#0A274E] shadow-xs transition-colors hover:bg-[#ECF8FA] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[#D8F1F4] bg-[#F4FBFD] lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-[1320px] flex-col gap-1 px-4 py-4 sm:px-6"
            >
              {navItems.map((item) => {
                const active = isNavItemActive(item.sectionId);
                return (
                  <Link
                    key={item.sectionId}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#D8F1F4] text-[#0A274E]"
                        : "text-[#0A274E]/80 hover:bg-white hover:text-[#1F9B96]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3">
                <Link
                  href="/contact#book-appointment"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#0A274E] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#133491]"
                >
                  <Calendar className="h-4 w-4 text-[#5ACCE0]" aria-hidden="true" />
                  <span>Book Appointment</span>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
