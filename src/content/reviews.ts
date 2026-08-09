export type Review = {
  id: string;
  name: string;
  title?: string;
  quote: string;
};

export const reviews: Review[] = [
  {
    id: "freddie",
    name: "Freddie TS",
    quote:
      "Calm, professional care throughout. Denplan Essentials has been a great fit — clear, straightforward and reassuring.",
  },
  {
    id: "amber",
    name: "Amber BT",
    title: "Welcome back",
    quote:
      "Naz put me completely at ease. I even received a complimentary scale and polish, and I’m considering straightening next.",
  },
  {
    id: "fanella",
    name: "Fanella & Feliz R",
    quote:
      "As a nervous patient I was looked after brilliantly. We travel over 40 miles because the care is worth it.",
  },
];
