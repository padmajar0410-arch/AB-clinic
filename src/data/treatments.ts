import type { TreatmentIconKey } from "@/components/TreatmentIcons";

export interface TreatmentItem {
  number: string;
  slug: string;
  title: string;
  iconKey: TreatmentIconKey;
  shortDescription: string;
  heroSummary: string;
  overview: string;
  indications: string[];
  processSteps: Array<{ title: string; detail: string }>;
}

export const treatmentsData: TreatmentItem[] = [
  {
    number: "01",
    slug: "full-mouth-rehabilitation",
    title: "Full Mouth Rehabilitation",
    iconKey: "rehab",
    shortDescription:
      "Coordinated restoration of worn, missing, or damaged teeth to rebuild comfortable bite function and balanced aesthetics.",
    heroSummary:
      "Structured multi-disciplinary treatment planning to restore chewing comfort, bite stability, and overall oral health.",
    overview:
      "Full mouth rehabilitation combines restorative, endodontic, and prosthetic care into a sequenced plan when multiple teeth are worn, fractured, or missing. Every rehabilitation plan begins with a thorough bite and jaw joint evaluation.",
    indications: [
      "Multiple worn, chipped, or severely decayed teeth across upper and lower arches",
      "Several missing teeth affecting chewing efficiency and facial support",
      "Collapsed bite or uneven tooth wear causing jaw discomfort",
      "Older dental work needing coordinated replacement and functional alignment",
    ],
    processSteps: [
      {
        title: "Comprehensive Diagnosis",
        detail: "Full oral exam, bite analysis, and diagnostic imaging across both arches.",
      },
      {
        title: "Phased Treatment Sequencing",
        detail: "Addressing foundational care prior to crowns, bridges, or implants.",
      },
      {
        title: "Final Bite Restoration",
        detail: "Coordinated crowns, bridges, veneers, or implants balanced for comfort.",
      },
    ],
  },
  {
    number: "02",
    slug: "dental-implants",
    title: "Dental Implants",
    iconKey: "implants",
    shortDescription:
      "Structured tooth replacement designed to restore natural chewing function and support surrounding jawbone stability.",
    heroSummary:
      "Evidence-based single or multiple tooth replacement consultations with thorough clinical and radiographic assessment.",
    overview:
      "Dental implants serve as biocompatible tooth root replacements that support custom crowns or bridges without relying on adjacent healthy teeth. Candidacy depends on bone volume, gum health, and overall medical history evaluated during consultation.",
    indications: [
      "Single missing tooth without altering neighbouring healthy teeth",
      "Multiple missing teeth requiring implant-supported crowns or bridges",
      "Patients seeking stable alternatives to removable dentures",
      "Long-term functional support for chewing and speech clarity",
    ],
    processSteps: [
      {
        title: "Diagnostic Planning",
        detail: "Oral evaluation and radiographic imaging to assess bone height and density.",
      },
      {
        title: "Implant Placement & Healing",
        detail: "Guided placement under local anaesthesia followed by an integration phase.",
      },
      {
        title: "Prosthetic Crown Restoration",
        detail: "Custom-shaded crown or bridge placement matched to your natural bite.",
      },
    ],
  },
  {
    number: "03",
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    iconKey: "rct",
    shortDescription:
      "Endodontic care aimed at relieving deep tooth infection, disinfecting root canals, and preserving natural teeth.",
    heroSummary:
      "Careful endodontic therapy under local anaesthesia to treat inflamed pulp tissue and save natural teeth.",
    overview:
      "When deep decay, cracks, or trauma reach the dental pulp, root canal treatment removes infected tissue, cleans and shapes the canal space, and seals the tooth to prevent reinfection.",
    indications: [
      "Persistent or throbbing toothache on biting or with hot and cold triggers",
      "Deep dental decay extending close to the nerve chamber",
      "Swelling or tenderness near the root of an affected tooth",
      "Fractured tooth requiring internal stabilisation before crown placement",
    ],
    processSteps: [
      {
        title: "Diagnosis & Local Anaesthesia",
        detail: "Radiographic check and comfortable numbing of the affected area.",
      },
      {
        title: "Cleaning & Shaping",
        detail: "Gentle removal of infected pulp and thorough canal disinfection.",
      },
      {
        title: "Sealing & Crown Protection",
        detail: "Biocompatible canal sealing followed by a protective restoration when advised.",
      },
    ],
  },
  {
    number: "04",
    slug: "braces-and-aligners",
    title: "Braces & Aligners",
    iconKey: "braces",
    shortDescription:
      "Orthodontic braces and clear aligner evaluations to gradually guide teeth into healthier bite and smile alignment.",
    heroSummary:
      "Structured orthodontic assessments for crowding, spacing, and bite alignment using fixed braces or clear aligners.",
    overview:
      "Orthodontic care improves both dental alignment and long-term oral hygiene by making crowded or overlapping teeth easier to clean. Treatment duration and appliance choice depend on individual bite goals.",
    indications: [
      "Crowded, rotated, or overlapping upper or lower teeth",
      "Noticeable gaps or spacing between teeth",
      "Overbite, crossbite, or bite imbalance concerns",
      "Teens and adults exploring metal/ceramic braces or removable clear aligners",
    ],
    processSteps: [
      {
        title: "Bite & Alignment Record",
        detail: "Clinical examination, dental models or scans, and orthodontic planning.",
      },
      {
        title: "Active Alignment Phase",
        detail: "Scheduled follow-up visits for braces adjustments or sequential aligner trays.",
      },
      {
        title: "Retention Phase",
        detail: "Custom retainers to help maintain achieved tooth positions over time.",
      },
    ],
  },
  {
    number: "05",
    slug: "crown-and-bridges",
    title: "Crown & Bridges",
    iconKey: "crowns",
    shortDescription:
      "Custom-fitted dental crowns to reinforce weakened teeth and fixed bridges to span gaps from missing teeth.",
    heroSummary:
      "Durable, natural-looking prosthetic crowns and fixed bridges crafted for comfortable bite balance.",
    overview:
      "Dental crowns cover and protect structurally weakened or root-canal-treated teeth, while fixed dental bridges replace one or more missing teeth by anchoring to adjacent supporting teeth.",
    indications: [
      "Teeth reinforced after root canal treatment or large restorations",
      "Cracked, fractured, or severely worn tooth crowns needing full coverage",
      "One or two missing teeth suited for a fixed dental bridge",
      "Replacing loose or worn existing crowns and bridges",
    ],
    processSteps: [
      {
        title: "Tooth Preparation & Shade Match",
        detail: "Careful shaping and accurate colour matching to neighbouring teeth.",
      },
      {
        title: "Precision Impression",
        detail: "Detailed dental impression and temporary protection while fabricated.",
      },
      {
        title: "Final Cementation & Bite Check",
        detail: "Verifying margin fit, bite comfort, and flossing access.",
      },
    ],
  },
  {
    number: "06",
    slug: "dental-veneers",
    title: "Dental Veneers",
    iconKey: "veneers",
    shortDescription:
      "Thin custom ceramic or composite shells designed to refine tooth colour, minor spacing, and front-tooth contours.",
    heroSummary:
      "Conservative aesthetic veneers planned around facial harmony, natural translucency, and enamel preservation.",
    overview:
      "Dental veneers are ultra-thin facings bonded to the front surfaces of visible teeth to address stubborn discolouration, chipped edges, or uneven shapes while keeping preparation conservative.",
    indications: [
      "Intrinsic tooth discolouration unresponsive to routine whitening",
      "Minor gaps, chipped incisal edges, or worn front teeth",
      "Slightly irregular tooth proportions in the smile zone",
      "Patients seeking durable ceramic or composite smile refinement",
    ],
    processSteps: [
      {
        title: "Aesthetic Consultation",
        detail: "Evaluating enamel thickness, bite forces, and desired shade.",
      },
      {
        title: "Conservative Preparation",
        detail: "Minimal shaping and precision impressions for custom veneer crafting.",
      },
      {
        title: "Adhesive Bonding",
        detail: "Careful shade try-in, bonding, and margin polishing.",
      },
    ],
  },
  {
    number: "07",
    slug: "teeth-whitening",
    title: "Teeth Whitening",
    iconKey: "whitening",
    shortDescription:
      "Dentist-supervised shade brightening designed to safely lift surface and deeper stains with sensitivity control.",
    heroSummary:
      "Clinically monitored teeth whitening options evaluated after checking enamel and gum health.",
    overview:
      "Professional teeth whitening begins with an oral check-up to confirm teeth and gums are healthy and free of untreated cavities. Clinician-guided protocols focus on even brightening while minimising post-care sensitivity.",
    indications: [
      "Extrinsic staining from tea, coffee, or dietary pigments",
      "Gradual age-related yellowing of natural tooth enamel",
      "Patients preparing for milestone events seeking a brighter natural shade",
      "Uniform shade brightening prior to matching front restorations",
    ],
    processSteps: [
      {
        title: "Pre-Whitening Oral Check",
        detail: "Assessing enamel health, existing fillings, and surface tartar.",
      },
      {
        title: "Gum Protection & Application",
        detail: "Shielding soft tissues before applying dentist-supervised whitening gel.",
      },
      {
        title: "Post-Care Guidance",
        detail: "Desensitising care and dietary tips to maintain brightness.",
      },
    ],
  },
  {
    number: "08",
    slug: "tooth-extraction",
    title: "Tooth Extraction",
    iconKey: "extraction",
    shortDescription:
      "Gentle routine and surgical extractions, including impacted wisdom teeth, with structured recovery guidance.",
    heroSummary:
      "Comfort-focused tooth removal and wisdom tooth management performed under sterile protocols.",
    overview:
      "When a tooth cannot be saved due to severe decay, fracture, or impaction, a carefully planned extraction protects surrounding teeth and bone. Local anaesthesia and gentle techniques keep the experience calm.",
    indications: [
      "Impacted or partially erupted wisdom teeth causing pain or gum swelling",
      "Severely decayed or fractured teeth beyond restorative repair",
      "Over-retained primary teeth or orthodontic space-creation extractions",
      "Advanced periodontal mobility requiring safe removal",
    ],
    processSteps: [
      {
        title: "Radiographic Assessment",
        detail: "Reviewing root anatomy and nearby structures before removal.",
      },
      {
        title: "Gentle Extraction",
        detail: "Performed under effective local anaesthesia with sterile instruments.",
      },
      {
        title: "Healing & Aftercare",
        detail: "Clear written recovery instructions and scheduled follow-up if needed.",
      },
    ],
  },
  {
    number: "09",
    slug: "pediatric-dentistry",
    title: "Pediatric Dentistry",
    iconKey: "pediatric",
    shortDescription:
      "Gentle, child-friendly dental check-ups, cavity prevention, fluoride guidance, and early habit monitoring.",
    heroSummary:
      "Calm, age-appropriate dental care designed to build positive oral hygiene habits from childhood.",
    overview:
      "Early positive dental visits help children feel relaxed while allowing clinicians to monitor jaw growth, erupting teeth, and cavity risk factors.",
    indications: [
      "First dental visits and routine growth-monitoring check-ups",
      "Preventive sealants and cavity risk management for primary and permanent teeth",
      "Gentle restorations for childhood tooth decay",
      "Guidance on brushing habits and early orthodontic screening",
    ],
    processSteps: [
      {
        title: "Child-Friendly Introduction",
        detail: "Unrushed familiarisation with the dental chair and instruments.",
      },
      {
        title: "Gentle Preventive Check",
        detail: "Examining primary teeth, eruption sequence, and enamel health.",
      },
      {
        title: "Parent & Child Guidance",
        detail: "Practical nutrition and brushing advice tailored to the child's age.",
      },
    ],
  },
  {
    number: "10",
    slug: "smile-designing",
    title: "Smile Designing",
    iconKey: "cosmetic",
    shortDescription:
      "Customised smile planning combining tooth proportion, shade, and gum symmetry for balanced natural aesthetics.",
    heroSummary:
      "Comprehensive aesthetic planning tailored to your facial features, lip line, and individual smile goals.",
    overview:
      "Smile designing brings together cosmetic, orthodontic, and restorative insights to plan natural-looking improvements. Each case is evaluated individually to align aesthetics with healthy bite function.",
    indications: [
      "Multiple aesthetic concerns involving tooth shape, alignment, and shade",
      "Uneven gum contours or worn front tooth edges",
      "Midline or spacing disharmony affecting smile balance",
      "Patients seeking a previewed, step-by-step aesthetic treatment plan",
    ],
    processSteps: [
      {
        title: "Smile & Facial Analysis",
        detail: "Photographs and clinical evaluation of tooth display, symmetry, and bite.",
      },
      {
        title: "Personalised Design Plan",
        detail: "Combining whitening, aligners, veneers, or bonding as clinically suited.",
      },
      {
        title: "Guided Execution",
        detail: "Phased delivery with shade checks and bite refinement.",
      },
    ],
  },
];

export function getTreatmentBySlug(slug: string): TreatmentItem | undefined {
  return treatmentsData.find((item) => item.slug === slug);
}
