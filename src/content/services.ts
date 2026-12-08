export type ServiceItem = {
  title: string;
  description?: string;
};

export type TreatmentCategory = {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  href: string;
  lead: string;
  body: string[];
  items: ServiceItem[];
  highlights: string[];
};

export const treatmentCategories: TreatmentCategory[] = [
  {
    id: "general",
    title: "General & Preventive",
    shortTitle: "General",
    summary:
      "Routine care that keeps smiles healthy — checks, gum care and restorations.",
    href: "/treatments/general",
    lead: "Stay ahead of problems with calm, thorough private check-ups and everyday care.",
    body: [
      "Prevention sits at the heart of what we do. Regular examinations, gum assessment and oral cancer screening help us catch issues early — and keep your smile comfortable for the long run.",
      "When something needs fixing, we explain the options clearly and treat at a pace that suits you.",
    ],
    items: [
      { title: "Routine checks" },
      { title: "Gum care" },
      { title: "Scale & polish" },
      { title: "Digital X-rays & 3D scans" },
      { title: "Fillings & restorations" },
      { title: "Root canal treatment" },
    ],
    highlights: [
      "New patient consultation £99",
      "Full exam & gum assessment",
      "Oral cancer screening",
      "Digital imaging on site",
    ],
  },
  {
    id: "restorative",
    title: "Restorative & Advanced",
    shortTitle: "Restorative",
    summary:
      "Rebuild comfort and function with implants, crowns, bridges and oral surgery.",
    href: "/treatments/restorative",
    lead: "From a single missing tooth to complex rehabilitation — planned carefully around comfort and longevity.",
    body: [
      "Restorative care is about getting you chewing, speaking and smiling with confidence again. We combine digital planning with experienced clinical hands.",
      "Dental implants are led by Dr Fady Michel Tadros, including cases that need bone grafting or sinus lifts.",
    ],
    items: [
      { title: "Dental implants" },
      { title: "Bone graft & sinus lift" },
      { title: "Crowns, bridges & dentures" },
      { title: "Full mouth rehabilitation & bite correction" },
      { title: "Wisdom teeth & oral surgery" },
    ],
    highlights: [
      "Implant consultation from £70",
      "CBCT scanning available",
      "Single implant with crown from £3,000",
      "Grafting & sinus lift options",
    ],
  },
  {
    id: "cosmetic",
    title: "Cosmetic",
    shortTitle: "Cosmetic",
    summary:
      "Whitening, bonding, veneers, Invisalign and smile makeovers tailored to you.",
    href: "/treatments/cosmetic",
    lead: "Subtle enhancements or a full smile refresh — designed around your face and goals.",
    body: [
      "Our cosmetic options include whitening, composite and porcelain veneers, bonding, clear aligners, bridges and implants.",
      "We take time to understand the look you want and recommend the most appropriate, natural-feeling approach.",
    ],
    items: [
      { title: "Teeth whitening" },
      { title: "Composite bonding" },
      { title: "Veneers & smile makeovers" },
      { title: "Invisalign & short-term orthodontics" },
      { title: "Reshaping & contouring" },
    ],
    highlights: [
      "Whitening trays from £410",
      "Composite bonding",
      "Veneers & smile makeovers",
      "Invisalign & short-term orthodontics",
    ],
  },
  {
    id: "family",
    title: "Family",
    shortTitle: "Family",
    summary:
      "Friendly care for children, teens and students — prevention first.",
    href: "/treatments/family",
    lead: "A relaxed welcome for every age — helping good habits stick from the first visit.",
    body: [
      "We see children, teens and students in a friendly private setting. Visits focus on prevention, clear advice and building confidence in the chair.",
      "Parents stay involved, and we keep explanations simple so everyone knows what happens next.",
    ],
    items: [
      { title: "Children’s dentistry" },
      { title: "Teen & student checks" },
      { title: "Sealants & fluoride" },
      { title: "Brushing & diet advice" },
    ],
    highlights: [
      "Prevention-first approach",
      "Gentle introductions for nervous children",
      "Practical home-care advice",
      "Family appointments welcome",
    ],
  },
  {
    id: "emergency",
    title: "Emergency",
    shortTitle: "Emergency",
    summary:
      "Same-day emergency appointments where possible for new and registered patients.",
    href: "/treatments/emergencies",
    lead: "Toothache, broken teeth or dental trauma — we’ll aim to see you as soon as we can.",
    body: [
      "We can help with toothache, broken teeth, lost crowns, swelling and dental trauma.",
      "Out of hours, registered patients should call 01295 261566 — the line is diverted. Call-out fees are £250 plus treatment. Denplan Emergency & Injury Cover may reclaim some fees.",
    ],
    items: [
      { title: "Toothache & infection" },
      { title: "Broken or knocked-out teeth" },
      { title: "Lost crowns & fillings" },
      { title: "Swelling & trauma" },
    ],
    highlights: [
      "Same-day where possible",
      "New and registered patients",
      "Out-of-hours diversion for practice patients",
      "£40 deposit arranged with the practice, not collected on this website",
    ],
  },
];

/** @deprecated Prefer treatmentCategories — kept for any legacy imports */
export type ServiceGroup = {
  id: string;
  title: string;
  summary: string;
  href: string;
  items: ServiceItem[];
};

export const serviceGroups: ServiceGroup[] = treatmentCategories.map(
  ({ id, title, summary, href, items }) => ({
    id,
    title,
    summary,
    href,
    items,
  }),
);

export const whyChooseUs = [
  {
    title: "Expert care, tailored to you",
    body: "Every smile is unique. From routine care to advanced treatment, we design a plan that fits your needs.",
  },
  {
    title: "Gentle, friendly dentistry",
    body: "We welcome adults, children and nervous patients, taking time to listen and put you at ease.",
  },
  {
    title: "Comprehensive check-ups",
    body: "Detailed dental and gum reviews, X-rays or scans if needed, and time to talk through your goals.",
  },
  {
    title: "Flexible private plans",
    body: "Choose pay as you go, Denplan Care or Denplan Essentials from £15.20 a month.",
  },
  {
    title: "Prevention first",
    body: "Regular check-ups and personalised advice help you avoid future problems — and stay comfortable.",
  },
] as const;

export const implantContent = {
  title: "Dental Implants",
  lead: "Restore missing teeth with implant care led by Dr Fady Michel Tadros.",
  body: [
    "Dr Fady holds a Master’s in Oral & Maxillofacial Surgery and a Master’s in Oral Implantology. He has placed hundreds of implants, including cases that need bone grafting and sinus lifts.",
    "From a single missing tooth to more complex rehabilitation, we plan carefully with digital imaging so you know what to expect at every step.",
  ],
  highlights: [
    "Implant consultation from £70",
    "CBCT scanning available",
    "Single implant with crown from £3,000",
    "Bone graft and sinus lift options",
  ],
};

export const cosmeticContent = {
  title: "Cosmetic Dentistry",
  lead: treatmentCategories.find((c) => c.id === "cosmetic")!.lead,
  body: treatmentCategories.find((c) => c.id === "cosmetic")!.body,
  highlights: treatmentCategories.find((c) => c.id === "cosmetic")!.highlights,
};

export const emergencyContent = {
  title: "Dental Emergencies",
  lead: treatmentCategories.find((c) => c.id === "emergency")!.lead,
  body: treatmentCategories.find((c) => c.id === "emergency")!.body,
  highlights: treatmentCategories.find((c) => c.id === "emergency")!.highlights,
};

export const denplan = {
  title: "Denplan",
  body: "Proud to be one of the largest Denplan Care providers in Oxfordshire and a Denplan Excel practice. Care and Essentials plans start from £15.20 a month, with 10% off many treatments on Essentials.",
};

export function getTreatmentCategory(id: string) {
  return treatmentCategories.find((c) => c.id === id);
}
