export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  imageAlt: string;
  isPlaceholder: boolean;
}

export const galleryData: GalleryItem[] = [
  {
    id: "tooth-fairy-award",
    title: "Pediatric Check-Up Milestone",
    description: "Dr. Abhishek Kumar presenting The Tooth Fairy Award to a smiling young patient.",
    category: "Doctors & Patients",
    image: "/images/gallery/gallery-01.jpg",
    imageAlt: "Dr. Abhishek Kumar with young patient holding The Tooth Fairy Award certificate",
    isPlaceholder: false,
  },
  {
    id: "loupes-dental-care",
    title: "Precision Chairside Treatment",
    description: "Focused dental care performed with surgical loupes and protective clinical protocols.",
    category: "Doctors & Patients",
    image: "/images/gallery/gallery-02.jpg",
    imageAlt: "Dentist performing chairside dental procedure with magnification loupes",
    isPlaceholder: false,
  },
  {
    id: "clinical-team-smile",
    title: "Doctors & Happy Patient",
    description: "Our dental team sharing a warm post-treatment smile with a satisfied patient.",
    category: "Doctors & Patients",
    image: "/images/gallery/gallery-03.jpg",
    imageAlt: "AB Dental Hospital doctors and smiling patient",
    isPlaceholder: false,
  },
  {
    id: "brave-at-dentist",
    title: "Brave Patient Recognition",
    description: "Dr. Abhishek Kumar celebrating a confident dental visit with a certificate of bravery.",
    category: "Doctors & Patients",
    image: "/images/gallery/gallery-04.jpg",
    imageAlt: "Dr. Abhishek Kumar with pediatric patient holding bravery certificate",
    isPlaceholder: false,
  },
  {
    id: "family-dental-care",
    title: "Family & Child Dental Visit",
    description: "Comfortable, family-friendly pediatric care celebrating positive dental habits.",
    category: "Doctors & Patients",
    image: "/images/gallery/gallery-05.jpg",
    imageAlt: "Dr. Abhishek Kumar with pediatric patient and family",
    isPlaceholder: false,
  },
  {
    id: "aligner-consultation",
    title: "Clear Aligner Case Presentation",
    description: "Dr. Abhishek Kumar discussing custom clear aligner planning during consultation.",
    category: "Doctors & Patients",
    image: "/images/gallery/gallery-06.jpg",
    imageAlt: "Dr. Abhishek Kumar presenting clear aligners case kit",
    isPlaceholder: false,
  },
  {
    id: "pediatric-team-care",
    title: "Team & Great Smile Award",
    description: "Surgical and pediatric team celebrating a completed check-up with a young patient.",
    category: "Doctors & Patients",
    image: "/images/gallery/gallery-07.jpg",
    imageAlt: "AB Dental Hospital doctors and child holding Congratulations certificate",
    isPlaceholder: false,
  },
  {
    id: "award-winning-smiles",
    title: "Doctors & Double Certificate Smile",
    description: "Clinical team congratulating a young patient on completing her dental care cleanly.",
    category: "Doctors & Patients",
    image: "/images/gallery/gallery-08.jpg",
    imageAlt: "Doctors and young patient holding Tooth Fairy and bravery certificates",
    isPlaceholder: false,
  },
];
