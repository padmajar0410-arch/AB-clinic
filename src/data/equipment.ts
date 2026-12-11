export interface EquipmentItem {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  image: string;
  imageAlt: string;
  icon: "scan" | "radio" | "glasses" | "smartphone";
  isConfirmed: boolean;
}

export const equipmentData: EquipmentItem[] = [
  {
    id: "dental-scanner",
    name: "Dental Scanner",
    shortDescription: "Digital 3D intraoral scanning for accurate treatment planning.",
    fullDescription:
      "Digital 3D intraoral scanning for accurate treatment planning and prosthetic impressions without traditional putty trays.",
    features: [
      "Supports crowns, aligners and prosthetic impressions.",
    ],
    image: "/images/equipment/equipment-scanner.jpg",
    imageAlt: "3D intraoral Dental Scanner and digital arch scan display at AB Dental Hospital",
    icon: "scan",
    isConfirmed: false,
  },
  {
    id: "digital-xray",
    name: "Digital X-Ray",
    shortDescription: "Low-dose imaging for quick and accurate diagnosis.",
    fullDescription:
      "Low-dose digital radiography to visualise tooth roots, supporting bone levels, and hidden decay with chairside clarity.",
    features: [
      "Helps detect root, bone and hidden dental issues.",
    ],
    image: "/images/equipment/equipment-xray.jpg",
    imageAlt: "Digital Dental X-Ray imaging unit and radiograph monitor at AB Dental Hospital",
    icon: "radio",
    isConfirmed: false,
  },
  {
    id: "dental-loupes",
    name: "Dental Loupes",
    shortDescription: "Magnified visual support for precise dental procedures.",
    fullDescription:
      "Clinical magnification loupes help dental surgeons inspect fine tooth fissures, canal openings, and restoration margins.",
    features: [
      "Improves accuracy during detailed and complex treatments.",
    ],
    image: "/images/equipment/equipment-loupes.jpg",
    imageAlt: "Dental Loupes with LED headlight on clinical tray at AB Dental Hospital",
    icon: "glasses",
    isConfirmed: false,
  },
  {
    id: "portable-xray",
    name: "Portable X-Ray",
    shortDescription: "Compact chairside radiographic unit for faster workflow.",
    fullDescription:
      "Compact chairside radiographic unit designed for convenient and efficient in-clinic dental imaging.",
    features: [
      "Convenient and efficient in-clinic dental imaging.",
    ],
    image: "/images/equipment/equipment-portable-xray.jpg",
    imageAlt: "Compact handheld Portable X-Ray unit at AB Dental Hospital",
    icon: "smartphone",
    isConfirmed: false,
  },
];
