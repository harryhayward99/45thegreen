export type FeeItem = {
  name: string;
  price: string;
};

export type FeeCategory = {
  id: string;
  title: string;
  updatedNote?: string;
  items: FeeItem[];
};

export const feeCategories: FeeCategory[] = [
  {
    id: "general",
    title: "General Dentistry",
    updatedNote: "Updated June 2026 — prices from",
    items: [
      { name: "Examination", price: "£52" },
      {
        name: "New patient exam + gum health & oral cancer screening + initial X-rays",
        price: "£99",
      },
      { name: "Children’s exam (under 18)", price: "£28" },
      { name: "Young adult exam (18–20)", price: "£36" },
      { name: "Scale & polish with dentist", price: "£70" },
      { name: "Hygienist 30 minutes", price: "£80" },
      { name: "Small X-ray", price: "£30+" },
      { name: "OPG adult", price: "£60" },
      { name: "OPG child", price: "£35" },
      { name: "Composite filling", price: "£145+" },
      { name: "Root canal", price: "£575–£600" },
      { name: "Extraction", price: "£175+" },
      { name: "Surgical extraction", price: "£225" },
      { name: "Whitening trays", price: "£410" },
      { name: "Whitening top-up (pack of 4)", price: "£130" },
      { name: "Whitening top-up (single)", price: "£35" },
      { name: "Waterlase", price: "£250+" },
      { name: "Crown / bridge / veneer per unit", price: "£650+" },
      { name: "Acrylic denture", price: "£1,200+" },
      { name: "Chrome denture", price: "£1,800+" },
      { name: "Soft reline", price: "£195" },
      { name: "Orthodontic consultation", price: "£150" },
      { name: "Retainers", price: "£150" },
      { name: "Gum shield", price: "£95" },
      { name: "Denplan lab fee per unit", price: "£410" },
      { name: "Night guard", price: "£175" },
      { name: "IV sedation (per session + treatment)", price: "from £500" },
      { name: "Out-of-hours call-out", price: "£250" },
    ],
  },
  {
    id: "implants",
    title: "Implant & Augmentation",
    updatedNote: "Updated June 2026 — prices from",
    items: [
      { name: "Implant consultation", price: "£70" },
      { name: "CBCT", price: "£100" },
      { name: "Single implant with crown", price: "£3,000" },
      { name: "Bone graft", price: "£750" },
      { name: "Sinus lift", price: "£800" },
    ],
  },
];
