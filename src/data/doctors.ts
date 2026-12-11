export interface DoctorProfile {
  id: string;
  name: string;
  qualifications: string[];
  specialization: string;
  experience: string;
  bio: string;
  bioParagraphs: string[];
  expertise: string[];
  image: string | null;
  imageAlt: string;
  isVerified: boolean;
}

export const doctorsData: DoctorProfile[] = [
  {
    id: "dr-abhishek-kumar",
    name: "Dr. Abhishek Kumar",
    qualifications: ["BDS"],
    specialization: "BDS | Dental Surgeon | 5+ Years of Clinical Experience",
    experience: "5+ Years of Clinical Experience",
    bio: "Dr. Abhishek Kumar is a dentist in HBR Layout, Bangalore, associated with AB Dental Hospital. With over 5 years of clinical experience, he focuses on comprehensive dental care, accurate diagnosis and personalised treatment planning.",
    bioParagraphs: [
      "Dr. Abhishek Kumar is a dentist in HBR Layout, Bangalore, associated with AB Dental Hospital. With over 5 years of clinical experience, he focuses on comprehensive dental care, accurate diagnosis and personalised treatment planning.",
      "At AB Dental Hospital, patients can access a wide range of treatments, including dental implants, root canal treatment, crowns and bridges, full mouth rehabilitation, gum care, smile designing and cosmetic dentistry.",
      "Dr. Abhishek believes in a patient-centred approach, emphasising clear communication, comfortable dental experiences and informed treatment decisions. His commitment is to help patients achieve and maintain healthy, functional and confident smiles through quality dental care.",
    ],
    expertise: [
      "Dental Implants",
      "Root Canal Treatment",
      "Crowns & Bridges",
      "Full Mouth Rehabilitation",
      "Gum Care",
      "Smile Designing",
      "Cosmetic Dentistry",
    ],
    image: "/images/doctors/dr-abhishek-kumar.jpg",
    imageAlt: "Dr. Abhishek Kumar - Dental Surgeon at AB Dental Hospital",
    isVerified: true,
  },
];
