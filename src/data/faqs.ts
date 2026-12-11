export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqsData: FAQItem[] = [
  {
    id: "appointment-booking",
    question: "How can I book an appointment at AB Dental Hospital?",
    answer:
      "You can request an appointment directly through the booking form on this website or call us at 096639 59963 to schedule your consultation.",
  },
  {
    id: "clinic-location",
    question: "Where is AB Dental Hospital located?",
    answer:
      "AB Dental Hospital is located at First Floor, A.R.Mansion, No. 1209, Sree Rama Temple Rd, opp. to Razakhiya Hotel, beside das furnishing, 3rd Block, HBR Layout, Bengaluru, Karnataka 560043.",
  },
  {
    id: "consultation-process",
    question: "What happens during a first dental consultation?",
    answer:
      "During your initial visit, Dr. Abhishek Kumar and the clinical team review your dental and medical history, examine your teeth and gums, and recommend diagnostic imaging only when clinically needed. You receive a clear explanation of findings before any procedure begins.",
  },
  {
    id: "available-treatments",
    question: "What dental treatments are available at AB Dental Hospital?",
    answer:
      "AB Dental Hospital provides consultations and care for Full Mouth Rehabilitation, Dental Implants, Root Canal Treatment, Braces & Aligners, Crown & Bridges, Dental Veneers, Teeth Whitening, Tooth Extraction, Pediatric Dentistry, and Smile Designing.",
  },
  {
    id: "opening-hours",
    question: "What are the clinic opening hours?",
    answer:
      "AB Dental Hospital is listed as Open 24 Hours. You can call 096639 59963 ahead of your visit to confirm doctor availability for your preferred time.",
  },
  {
    id: "dental-emergencies",
    question: "How should I handle an urgent dental toothache or injury?",
    answer:
      "If you experience sudden tooth pain, swelling, a knocked-out tooth, or a broken restoration, call 096639 59963 for prompt assistance. Avoid placing aspirin directly on gums and rinse gently with lukewarm water until evaluated.",
  },
  {
    id: "treatment-planning",
    question: "Will I receive a clear treatment plan and timeline before starting?",
    answer:
      "Yes. Following your examination, our team explains the sequence of recommended visits, expected timelines, and care options tailored to your comfort and oral health priorities.",
  },
];
