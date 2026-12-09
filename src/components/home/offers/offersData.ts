import { denplan } from "@/content/services";
import { site } from "@/content/site";

/**
 * Home offers carousel — add a new object to feature another offer.
 * `consult` is the default (first) tab; keep it first unless you change
 * `useOfferCarousel`’s initial id.
 */
export const offers = [
  {
    id: "consult",
    label: "New patient",
    kicker: "Start with us",
    title: `Consultation £${site.newPatientFee}`,
    detail:
      "A full first visit — examination, oral health check, cancer screening, initial X-rays and a plan in plain English.",
    bullets: [
      "Teeth & gums examined properly",
      "Time to talk through what matters to you",
      "No pressure to book treatment on the day",
    ],
    image: "/images/practice/treatment-room.jpg",
    imageAlt: "Dental care at 45 The Green Dental Practice",
    kind: "list" as const,
    cta: "Book a consultation",
    href: "/#contact",
  },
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
    cta: "Ask about whitening",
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
    cta: "Ask about Denplan",
    href: "/treatments/denplan",
  },
] as const;

export type Offer = (typeof offers)[number];
export type OfferId = Offer["id"];
