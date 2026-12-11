export interface HeroStatItem {
  id: string;
  label: string;
  value: string;
  icon: "users" | "implant" | "root-canal" | "sparkles";
  isVerified: boolean;
}

export interface ClinicConfig {
  name: string;
  shortName: string;
  tagline: string;
  domain: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  address: {
    line1: string;
    line2: string;
    full: string;
    isVerified: boolean;
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    whatsappDisplay: string;
    email: string;
    timings: string;
    emergencyNote: string;
    googleMapsUrl: string;
    googleMapsEmbedUrl: string;
  };
  media: {
    logoImage: string | null;
    heroBackgroundImage: string;
    heroDoctorPortrait: string;
    aboutVideoSrc: string | null;
    aboutPosterImage: string;
  };
  socials: {
    instagram: string;
    facebook: string;
    youtube: string;
    pinterest: string;
    linkedin: string;
  };
  heroStats: HeroStatItem[];
}

export function isPlaceholder(value: string | null | undefined): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  return trimmed.startsWith("[") && trimmed.endsWith("]");
}

export function getVerifiedTelHref(phone: string): string | null {
  if (isPlaceholder(phone)) return null;
  const digits = phone.replace(/[^\d+]/g, "");
  return digits.length >= 10 ? `tel:${digits}` : null;
}

export function getVerifiedWhatsAppHref(whatsapp: string, message?: string): string | null {
  if (isPlaceholder(whatsapp)) return null;
  const digits = whatsapp.replace(/\D/g, "");
  if (digits.length < 10) return null;
  const encoded = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${encoded}`;
}

export function getVerifiedMailHref(email: string): string | null {
  if (isPlaceholder(email) || !email.includes("@")) return null;
  return `mailto:${email.trim()}`;
}

export const clinicConfig: ClinicConfig = {
  name: "AB Dental Hospital",
  shortName: "AB Dental",
  tagline: "Expert Dental Care You Can Trust",
  domain: "https://www.abdentalhospital.com",
  city: "Bengaluru",
  state: "Karnataka",
  country: "India",
  postalCode: "560043",
  address: {
    line1: "First Floor, A.R.Mansion, No. 1209, Sree Rama Temple Rd",
    line2: "opp. to Razakhiya Hotel, beside das furnishing, 3rd Block, HBR Layout, Bengaluru, Karnataka 560043",
    full: "First Floor, A.R.Mansion, No. 1209, Sree Rama Temple Rd, opp. to Razakhiya Hotel, beside das furnishing, 3rd Block, HBR Layout, Bengaluru, Karnataka 560043",
    isVerified: true,
  },
  contact: {
    phone: "+919663959963",
    phoneDisplay: "096639 59963",
    whatsapp: "+919663959963",
    whatsappDisplay: "096639 59963",
    email: "abdentalhospital@gmail.com",
    timings: "Open 24 Hours",
    emergencyNote: "Open 24 hours for dental consultations and urgent care assistance.",
    googleMapsUrl: "https://maps.app.goo.gl/1dKxskqTNmaqVArw5",
    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.139905371867!2d77.62258659999999!3d13.0267614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae173917337b47%3A0xe69648c307d217d2!2sAB%20Dental%20Hospital%20HBR%20Layout!5e0!3m2!1sen!2sin!4v1796291832811!5m2!1sen!2sin",
  },
  media: {
    logoImage: "/images/branding/ab-dental-logo.jpg",
    heroBackgroundImage: "/images/hero/clinic-hero-reception.jpg",
    heroDoctorPortrait: "/images/hero/hero-doctor-composition.png",
    aboutVideoSrc: null,
    aboutPosterImage: "/images/hero/about-arch-placeholder.svg",
  },
  socials: {
    instagram: "https://www.instagram.com/abdentalhospital/",
    facebook: "https://www.facebook.com/abdentalhospital/",
    youtube: "https://www.youtube.com/@abdentalhospital",
    pinterest: "https://in.pinterest.com/abdentalhospital/",
    linkedin: "https://www.linkedin.com/company/abdentalhospital/",
  },
  heroStats: [
    {
      id: "patients-treated",
      label: "Patients Treated",
      value: "[VERIFIED_STATISTICS]",
      icon: "users",
      isVerified: false,
    },
    {
      id: "dental-implants",
      label: "Dental Implants",
      value: "[VERIFIED_STATISTICS]",
      icon: "implant",
      isVerified: false,
    },
    {
      id: "root-canals",
      label: "Root Canal Treatments",
      value: "[VERIFIED_STATISTICS]",
      icon: "root-canal",
      isVerified: false,
    },
    {
      id: "smile-transformations",
      label: "Smile Transformations",
      value: "[VERIFIED_STATISTICS]",
      icon: "sparkles",
      isVerified: false,
    },
  ],
};
