import {
  Accessibility,
  ArrowRight,
  Building2,
  Car,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  Send,
} from "lucide-react";
import {
  clinicConfig,
  getVerifiedTelHref,
  getVerifiedWhatsAppHref,
  isPlaceholder,
} from "@/config/clinic";
import { MotionReveal } from "./MotionReveal";

const clinicAmenities = [
  { label: "Parking Available", icon: Car },
  { label: "Wheelchair Accessible", icon: Accessibility },
  { label: "Lift Access", icon: Building2 },
];

export function ContactBento() {
  const telHref = getVerifiedTelHref(clinicConfig.contact.phone);
  const waHref =
    getVerifiedWhatsAppHref(
      clinicConfig.contact.whatsapp,
      "Hello AB Dental Hospital, I would like to book an appointment or enquire about dental care."
    ) ??
    getVerifiedWhatsAppHref(
      clinicConfig.contact.phone,
      "Hello AB Dental Hospital, I would like to book an appointment or enquire about dental care."
    );
  const mapsAvailable = !isPlaceholder(clinicConfig.contact.googleMapsUrl);
  const hasEmbedMap = Boolean(clinicConfig.contact.googleMapsEmbedUrl);

  return (
    <div className="flex h-full flex-col gap-5">
      {/* Top Row: Talk to Our Team */}
      <MotionReveal delay={0.06}>
        <div className="flex flex-col justify-between gap-5 rounded-[24px] border border-white/95 bg-white/86 p-6 shadow-[0_18px_46px_rgba(8,42,92,0.1)] backdrop-blur-md transition-shadow duration-300 hover:shadow-[0_22px_52px_rgba(8,42,92,0.14)]">
          <div>
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DCEEF8] text-[#072B61]">
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold tracking-tight text-[#0A274E] sm:text-[19px]">
                Talk to Our Team
              </h3>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#466278] sm:text-[13.5px]">
              Have a question about a treatment or need help scheduling your visit? Reach our
              desk directly.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {telHref ? (
              <a
                href={telHref}
                className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#C6DCEC] bg-white/95 px-4 py-2.5 text-xs font-bold text-[#0A274E] shadow-2xs transition-all duration-200 hover:border-[#072B61] hover:bg-[#072B61] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#072B61] sm:text-[13.5px]"
              >
                <Phone
                  className="h-4 w-4 text-[#0B397B] transition-colors group-hover:text-white"
                  aria-hidden="true"
                />
                <span>{clinicConfig.contact.phoneDisplay}</span>
              </a>
            ) : null}

            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#072B61] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(7,43,97,0.2)] transition-all duration-200 hover:bg-[#0D418B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#072B61] sm:text-[13.5px]"
              >
                <MessageCircle className="h-4 w-4 text-[#7AD6EC]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            ) : null}
          </div>
        </div>
      </MotionReveal>

      {/* Bottom Row: Visit Our Clinic + Embedded Map Pin */}
      <MotionReveal delay={0.12} className="flex-1">
        <div className="flex h-full flex-col justify-between rounded-[24px] border border-white/95 bg-white/86 p-6 shadow-[0_18px_46px_rgba(8,42,92,0.1)] backdrop-blur-md transition-shadow duration-300 hover:shadow-[0_22px_52px_rgba(8,42,92,0.14)]">
          <div className="grid h-full grid-cols-1 items-stretch gap-6 md:grid-cols-12">
            {/* Left side: Address, Amenities, Pill Directions Button */}
            <div className="flex flex-col justify-between md:col-span-6">
              <div>
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DCEEF8] text-[#072B61]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold tracking-tight text-[#0A274E] sm:text-[19px]">
                    Visit Our Clinic
                  </h3>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#466278] sm:text-[13px]">
                  {clinicConfig.address.full}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {clinicAmenities.map((amenity) => {
                    const Icon = amenity.icon;
                    return (
                      <li
                        key={amenity.label}
                        className="flex items-center gap-2.5 text-xs font-medium text-[#0A274E] sm:text-[13px]"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E5F2FA] text-[#0B397B]">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{amenity.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {mapsAvailable && (
                <div className="mt-5">
                  <a
                    href={clinicConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-[#C6DCEC] bg-white/95 px-4 py-2 text-xs font-semibold text-[#0A274E] shadow-2xs transition-all duration-200 hover:border-[#072B61] hover:bg-[#072B61] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#072B61] sm:text-[13px]"
                  >
                    <Send
                      className="h-3.5 w-3.5 text-[#0B397B] transition-colors group-hover:text-white"
                      aria-hidden="true"
                    />
                    <span>Get Directions on Google Maps</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              )}
            </div>

            {/* Right side: Embedded Google Map with AB Dental - HBR Layout badge */}
            <div className="md:col-span-6">
              <div className="relative h-full min-h-[250px] w-full overflow-hidden rounded-[18px] border border-[#D4E8F4] bg-[#ECF8FA] shadow-inner">
                {hasEmbedMap ? (
                  <iframe
                    src={clinicConfig.contact.googleMapsEmbedUrl}
                    title="AB Dental Hospital HBR Layout Google Maps Pin"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="h-full min-h-[250px] w-full border-0"
                  />
                ) : null}

                {/* Floating pill pin label matching reference */}
                <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-2 rounded-full border border-[#DCEBF4] bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#0A274E] shadow-md backdrop-blur-xs">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#072B61] text-white">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>AB Dental - HBR Layout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MotionReveal>
    </div>
  );
}
