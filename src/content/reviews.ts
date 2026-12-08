export type Review = {
  id: string;
  name: string;
  title?: string;
  quote: string;
  source?: string;
  date?: string;
  rating?: number;
  topic?: "general" | "emergency" | "family" | "denplan" | "cosmetic" | "implants" | "nervous";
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

/** Website testimonials + strong Google quotes used across the site. */
export const reviews: Review[] = [
  {
    id: "freddie",
    name: "Freddie TS",
    quote:
      "I had my first appointment at 45 The Green this week and was genuinely impressed from start to finish. The practice is calm, beautifully maintained and extremely professional. From the moment I arrived, everything felt organised and unhurried. The clinician took time to explain my dental health clearly and talked me through the best way to maintain it long term. I also signed up for Denplan Essentials, which was explained properly and makes complete sense. It’s honestly the best value around for spreading the cost of routine care.",
    source: "Website",
    topic: "denplan",
    rating: 5,
  },
  {
    id: "amber",
    name: "Amber BT",
    quote:
      "I hadn’t seen a dentist for 14 months due to travelling, so I was a little nervous, but Naz was absolutely incredible and immediately put me at ease. The complimentary scale and polish was a lovely added bonus and left my teeth feeling so fresh. I’ve now decided to go ahead with straightening my wonky tooth — it’s going to give me so much more confidence to smile.",
    source: "Website",
    topic: "cosmetic",
    rating: 5,
  },
  {
    id: "fanella",
    name: "Fanella & Feliz R",
    quote:
      "I have always been extremely nervous and have avoided appointments for years. Walking through the door for the first time was a big step for me. From the moment I arrived, I felt understood rather than judged. For the first time in my life, I felt safe in a dental chair. My partner has now joined the practice as well. We travel over 40 miles to come here and genuinely look forward to our appointments.",
    source: "Website",
    topic: "nervous",
    rating: 5,
  },
  {
    id: "bec",
    name: "bec hinchliffe",
    quote:
      "Dan my son saw a lady Dentist Naz, he had knocked and broken his front tooth. Naz saw Dan on the same day, she was attentive, gentle and did a lovely job repairing his tooth with a composite filling. Thank you Naz and the lovely team at 45 The Green.",
    source: "Google",
    date: "March 2026",
    rating: 5,
    topic: "emergency",
  },
  {
    id: "katie",
    name: "katie sunderland",
    quote:
      "Once again i was seen within 24 hours - Naz was incredible. Same friendly team and most importantly, exceptional work on not the best teeth!",
    source: "Google",
    date: "February 2026",
    rating: 5,
    topic: "emergency",
  },
  {
    id: "garry",
    name: "Garry Williams",
    quote:
      "As usual I was greeted by name and with a smile by the receptionist which in itself sets them apart. Then called into the treatment room by my dentist Tim Sunderland. This “legend” has been my dentist for many years and I would NOT go anywhere else.",
    source: "Google",
    date: "February 2023",
    rating: 5,
    topic: "general",
  },
  {
    id: "del",
    name: "Del",
    quote:
      "An exceptional dental practice. Tim fixed my two front crowns using laser treatment — very jovial, gentle and informative throughout. My wife also had her dentures fitted and they're the best she's ever had. If you're nervous at the dentist, Tim is your man.",
    source: "Google",
    rating: 5,
    topic: "nervous",
  },
  {
    id: "wendys",
    name: "Wendys G.",
    quote:
      "Very happy with this dental practice. Very professional and courteous. The most lovely hygienist who is very patient and caring. My dentist is also very patient and understanding as I am a nervous patient. The reception staff are very friendly and welcoming and I wouldn't go anywhere else.",
    source: "Google",
    rating: 5,
    topic: "nervous",
  },
  {
    id: "alexander",
    name: "Alexander",
    quote:
      "5 star for good reason — lovely team and professional. Came to my support when let down by other practices. Thank you The Green Team — restored my faith in dentistry.",
    source: "Google",
    rating: 5,
    topic: "general",
  },
];
