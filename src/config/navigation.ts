export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export const navItems: NavItem[] = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Dentist", href: "/#doctors", sectionId: "doctors" },
  { label: "Treatments", href: "/#treatments", sectionId: "treatments" },
  { label: "Gallery", href: "/#gallery", sectionId: "gallery" },
  { label: "Testimonials", href: "/#testimonials", sectionId: "testimonials" },
  { label: "Contact", href: "/contact", sectionId: "contact" },
];
