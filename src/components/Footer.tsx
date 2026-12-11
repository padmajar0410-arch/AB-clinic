import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import {
  clinicConfig,
  getVerifiedMailHref,
  getVerifiedTelHref,
  isPlaceholder,
} from "@/config/clinic";
import { navItems } from "@/config/navigation";
import { treatmentsData } from "@/data/treatments";
import { ClinicLogo } from "./ClinicLogo";

type SocialKey = "facebook" | "instagram" | "youtube" | "pinterest" | "linkedin";

function SocialBrandIcon({ network }: { network: SocialKey }) {
  switch (network) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.2-1.5 1.5-1.5h1.7V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H7.7v3h2.6v8h3.2z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8L15.6 12 10 15.2z" />
        </svg>
      );
    case "pinterest":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
          <path d="M12.2 2C6.8 2 4 5.8 4 9.1c0 2 .8 3.8 2.4 4.4.3.1.5 0 .6-.3l.3-1.2c.1-.3 0-.4-.2-.7-.5-.6-.8-1.4-.8-2.4 0-3 2.3-5.7 6-5.7 3.3 0 5.1 2 5.1 4.7 0 3.5-1.6 6.5-3.9 6.5-1.3 0-2.2-1-1.9-2.3.4-1.5 1.1-3.1 1.1-4.2 0-1-.5-1.8-1.6-1.8-1.3 0-2.3 1.3-2.3 3.1 0 1.1.4 1.9.4 1.9l-1.5 6.4c-.4 1.7-.1 3.8 0 4 .1.1.2.1.3 0 .2-.2 1.8-2.3 2.3-4.3l.8-3.1c.4.8 1.6 1.5 2.9 1.5 3.8 0 6.4-3.5 6.4-8.1C20.5 5 17.1 2 12.2 2z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
          <path d="M6.5 8.5a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zM5 10h3v9.5H5V10zm5 0h2.9v1.3h.1c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.7 2 3.7 4.7v5.1h-3V15c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4v4.6H10V10z" />
        </svg>
      );
  }
}

const socialItems: Array<{ key: SocialKey; label: string }> = [
  { key: "facebook", label: "Facebook" },
  { key: "instagram", label: "Instagram" },
  { key: "youtube", label: "YouTube" },
  { key: "pinterest", label: "Pinterest" },
  { key: "linkedin", label: "LinkedIn" },
];

export function Footer() {
  const telHref = getVerifiedTelHref(clinicConfig.contact.phone);
  const mailHref = getVerifiedMailHref(clinicConfig.contact.email);

  return (
    <footer className="w-full bg-[#082246] pt-14 pb-20 text-[#D8EEF2] sm:pb-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Clinic Branding */}
          <div className="lg:col-span-3">
            <ClinicLogo compact variant="footer" />
            <p className="mt-4 text-sm leading-relaxed text-[#D8EEF2]/90">
              Patient-focused dental care at {clinicConfig.name} in {clinicConfig.city}.
              Structured consultations, preventive guidance, and personalised treatment planning.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {socialItems.map(({ key, label }) => {
                const rawUrl = clinicConfig.socials[key];
                const active = !isPlaceholder(rawUrl);

                return active ? (
                  <a
                    key={key}
                    href={rawUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${clinicConfig.name} on ${label}`}
                    title={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5ACCE0] hover:bg-[#5ACCE0] hover:text-[#082246] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5ACCE0]"
                  >
                    <SocialBrandIcon network={key} />
                  </a>
                ) : null;
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.sectionId}>
                  <Link
                    href={item.href}
                    className="text-[#D8EEF2]/85 transition-colors hover:text-[#5ACCE0]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Treatments */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Treatments</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {treatmentsData.map((treatment) => (
                <li key={treatment.slug}>
                  <Link
                    href={`/treatments/${treatment.slug}`}
                    className="text-[#D8EEF2]/85 transition-colors hover:text-[#5ACCE0]"
                  >
                    {treatment.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Location */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact & Location
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5ACCE0]" aria-hidden="true" />
                <span className="leading-relaxed text-[#D8EEF2]">
                  {clinicConfig.address.full}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#5ACCE0]" aria-hidden="true" />
                {telHref ? (
                  <a href={telHref} className="hover:text-[#5ACCE0]">
                    {clinicConfig.contact.phoneDisplay}
                  </a>
                ) : (
                  <span>{clinicConfig.contact.phoneDisplay}</span>
                )}
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#5ACCE0]" aria-hidden="true" />
                {mailHref ? (
                  <a href={mailHref} className="hover:text-[#5ACCE0]">
                    {clinicConfig.contact.email}
                  </a>
                ) : (
                  <span>{clinicConfig.contact.email}</span>
                )}
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#5ACCE0]" aria-hidden="true" />
                <span>{clinicConfig.contact.timings}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/12 px-12 pt-6 text-center text-xs text-[#D8EEF2]/80 sm:flex-row sm:px-14 sm:text-left">
          <p>&copy; AB Dental Hospital. All Rights Reserved.</p>
          <p>Bengaluru, Karnataka, India</p>
        </div>
      </div>
    </footer>
  );
}
