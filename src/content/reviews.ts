export type Review = {
  id: string;
  name: string;
  title?: string;
  quote: string;
  source?: string;
  date?: string;
  rating?: number;
};

/** Snapshot from Google Business Profile — update periodically */
export const googleReviewsSummary = {
  rating: 4.9,
  count: 102,
  label: "Google reviews",
  url: "https://www.google.com/maps/search/?api=1&query=45+The+Green+Dental+Practice+Banbury+OX16+9AB",
  writeUrl:
    "https://www.google.com/search?q=45+The+Green+Dental+Practice+Banbury+reviews",
} as const;

export const reviews: Review[] = [
  {
    id: "bec",
    name: "bec hinchliffe",
    quote:
      "Dan my son saw a lady Dentist Naz, he had knocked and broken his front tooth. Naz saw Dan on the same day, she was attentive, gentle and did a lovely job repairing his tooth with a composite filling. Thank you Naz and the lovely team at 45 The Green.",
    source: "Google",
    date: "March 2026",
    rating: 5,
  },
  {
    id: "katie",
    name: "katie sunderland",
    quote:
      "Once again i was seen within 24 hours - Naz was incredible. Same friendly team and most importantly, exceptional work on not the best teeth!",
    source: "Google",
    date: "February 2026",
    rating: 5,
  },
  {
    id: "garry",
    name: "Garry Williams",
    quote:
      "As usual I was greeted by name and with a smile by the receptionist which in itself sets them apart. Then called into the treatment room by my dentist Tim Sunderland. This “legend” has been my dentist for many years and I would NOT go anywhere else.",
    source: "Google",
    date: "February 2023",
    rating: 5,
  },
  {
    id: "del",
    name: "Del",
    quote:
      "An exceptional dental practice. Tim fixed my two front crowns using laser treatment — very jovial, gentle and informative throughout. My wife also had her dentures fitted and they're the best she's ever had. If you're nervous at the dentist, Tim is your man.",
    source: "Google",
    rating: 5,
  },
  {
    id: "wendys",
    name: "Wendys G.",
    quote:
      "Very happy with this dental practice. Very professional and courteous. The most lovely hygienist who is very patient and caring. My dentist is also very patient and understanding as I am a nervous patient. The reception staff are very friendly and welcoming and I wouldn't go anywhere else.",
    source: "Google",
    rating: 5,
  },
  {
    id: "alexander",
    name: "Alexander",
    quote:
      "5 star for good reason — lovely team and professional. Came to my support when let down by other practices. Thank you The Green Team — restored my faith in dentistry.",
    source: "Google",
    rating: 5,
  },
];
