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

/** Synced from 45thegreen.com fee guide (Updated June 2026). */
export const feeCategories: FeeCategory[] = [
  {
    id: "exams",
    title: "Exams & hygiene",
    updatedNote: "Updated June 2026 — prices from",
    items: [
      { name: "Examination", price: "£57" },
      {
        name: "New patient exam + gum health & oral cancer screening + initial X-rays",
        price: "£99",
      },
      { name: "Children’s exam (under 18)", price: "£38" },
      { name: "Young adult exam (18–20)", price: "£36" },
      { name: "Scale & polish with dentist", price: "£77" },
      { name: "Hygienist 30 minutes", price: "£90" },
      { name: "Small X-ray", price: "£25+" },
      { name: "OPG adult", price: "£60" },
      { name: "OPG child", price: "£35" },
    ],
  },
  {
    id: "restorative",
    title: "Fillings, root canal & extractions",
    updatedNote: "Updated June 2026 — prices from",
    items: [
      { name: "Composite filling", price: "from £162" },
      { name: "Root canal treatment", price: "from £600" },
      { name: "Extraction", price: "from £195" },
      { name: "Surgical extraction", price: "from £295" },
      { name: "Crown / bridge / veneer per unit", price: "from £720" },
      { name: "Waterlase", price: "from £250" },
      { name: "Denplan lab fee per unit", price: "£410" },
    ],
  },
  {
    id: "whitening",
    title: "Whitening & smile",
    updatedNote: "Updated June 2026 — prices from",
    items: [
      { name: "Whitening trays", price: "£410" },
      { name: "Whitening top-up (pack of 4)", price: "£130" },
      { name: "Whitening top-up (single)", price: "£35" },
      { name: "Orthodontic consultation", price: "POA" },
      { name: "Retainers", price: "from £160" },
    ],
  },
  {
    id: "dentures",
    title: "Dentures & appliances",
    updatedNote: "Updated June 2026 — prices from",
    items: [
      { name: "Acrylic denture", price: "from £1,200" },
      { name: "Chrome denture", price: "from £1,800" },
      { name: "Soft reline", price: "from £195" },
      { name: "Gum shield", price: "from £95" },
      { name: "Night guard", price: "from £295" },
    ],
  },
  {
    id: "urgent",
    title: "Sedation & urgent",
    updatedNote: "Updated June 2026 — prices from",
    items: [
      {
        name: "IV sedation (per session + treatment)",
        price: "from £500",
      },
      { name: "Out-of-hours call-out", price: "£250" },
    ],
  },
  {
    id: "implants",
    title: "Implants & augmentation",
    updatedNote: "Updated June 2026 — prices from",
    items: [
      { name: "Implant consultation", price: "POA" },
      { name: "CBCT", price: "£100" },
      { name: "Single implant with crown", price: "£3,500" },
      { name: "Bone graft", price: "£750" },
      { name: "Sinus lift", price: "£800" },
    ],
  },
];
