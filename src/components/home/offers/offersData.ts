import { denplan } from "@/content/services";

export const offers = [
  {
    id: "whitening",
    label: "Whitening",
    kicker: "Brighter smiles",
    title: "Whitening from £410",
    detail:
      "Professional trays for a brighter, natural-looking smile. Drag the slider to compare before and after.",
    bullets: [] as string[],
    image: "/images/offers/whitening-after.png",
    imageAlt: "Smile after professional whitening",
    kind: "whitening" as const,
    cta: "Get in touch",
    href: "/#contact",
  },
  {
    id: "consult",
    label: "New patient",
    kicker: "Start with us",
    title: "New patient consultation",
    detail: "A full new-patient visit for £99, including:",
    bullets: [
      "Full dental examination of teeth & gums",
      "Oral health check & cancer screening",
      "Initial X-rays & personalised plan",
    ],
    image: "/images/practice/treatment-room.jpg",
    imageAlt: "Dental care at 45 The Green Dental Practice",
    kind: "list" as const,
    cta: "Get in touch",
    href: "/#contact",
  },
  {
    id: "denplan",
    label: "Denplan",
    kicker: "Spread the cost",
    title: "Denplan from £15.20",
    detail: denplan.body,
    bullets: [] as string[],
    image: "/images/offers/denplan-promo.png",
    imageAlt: "Join Denplan — affordable monthly dental care",
    kind: "copy" as const,
    cta: "Get in touch",
    href: "/#contact",
  },
] as const;

export type Offer = (typeof offers)[number];
export type OfferId = Offer["id"];
