export const site = {
  name: "45 The Green",
  legalName: "45 The Green Dental Practice",
  operator: "T J Sunderland Ltd",
  tagline: "Private dental care with a personal touch",
  description:
    "Private dentist in Banbury at 45 The Green Dental Practice. Fully private care for check-ups, implants, cosmetic dentistry, family dentistry, Denplan and same-day emergencies. Trusted at this address for over 100 years. New patients welcome.",
  phone: "01295 261566",
  phoneHref: "tel:01295261566",
  email: "bec@45thegreen.com",
  emailHref: "mailto:bec@45thegreen.com",
  instagram: "45thegreendental",
  instagramHref: "https://www.instagram.com/45thegreendental/",
  address: {
    line1: "45 The Green",
    line2: "South Bar Street",
    city: "Banbury",
    region: "Oxfordshire",
    postcode: "OX16 9AB",
    country: "United Kingdom",
  },
  addressDisplay:
    "45 The Green, South Bar Street, Banbury, Oxfordshire, OX16 9AB",
  geo: {
    latitude: 52.0596,
    longitude: -1.3401,
  },
  mapsEmbedUrl:
    "https://www.google.com/maps?q=45+The+Green,+South+Bar+Street,+Banbury,+OX16+9AB&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=45+The+Green+South+Bar+Street+Banbury+OX16+9AB",
  denplanUrl: "https://www.denplan.co.uk/dentists/why-denplan",
  denplanEssentialsUrl:
    "http://denplan.co.uk/patients/find-a-dentist/essentials-comparison-page/1118",
  bookingDeposit: 40,
  noPaymentNotice:
    "This website does not collect card numbers, bank details, or payments.",
  newPatientFee: 99,
  url: "https://www.45thegreen.com",
} as const;

export const hours = [
  { day: "Monday", open: "08:30", close: "18:15", note: null },
  { day: "Tuesday", open: "08:30", close: "18:15", note: null },
  { day: "Wednesday", open: "08:30", close: "19:00", note: null },
  { day: "Thursday", open: "08:30", close: "17:30", note: null },
  { day: "Friday", open: "08:30", close: "17:00", note: null },
  { day: "Saturday", open: null, close: null, note: "By appointment" },
  { day: "Sunday", open: null, close: null, note: "Closed" },
] as const;

export type NavChild = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: readonly NavChild[];
};

export const serviceNav: readonly NavChild[] = [
  { label: "New patient visit", href: "/treatments/new-patient" },
  {
    label: "General and Preventive Dentistry",
    href: "/treatments/general",
  },
  {
    label: "Restorative and Advanced Dentistry",
    href: "/treatments/restorative",
  },
  { label: "Cosmetic Dentistry", href: "/treatments/cosmetic" },
  { label: "Family Dentistry", href: "/treatments/family" },
  { label: "Dental emergencies", href: "/treatments/emergencies" },
  { label: "Dental implants", href: "/treatments/implants" },
  { label: "Denplan", href: "/treatments/denplan" },
] as const;

export const nav: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/treatments", children: serviceNav },
  { label: "Our Team", href: "/team" },
  { label: "Reviews", href: "/reviews" },
  { label: "Prices", href: "/fees" },
  { label: "FAQ", href: "/faq" },
] as const;

export const parking = {
  free: "Free parking at the rear via Crouch Street",
  disabled: "Disabled parking at the front on Oxford Road",
  access: "Wheelchair access available",
  directions:
    "Drive along Crouch Street and turn into the free rear car park behind the practice. From there it is a short walk straight through to reception. If you need drop-off help or wheelchair access from Oxford Road, call ahead and the team will be ready.",
} as const;

export function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 || 12;
  return `${hour12}:${m.toString().padStart(2, "0")} ${suffix}`;
}

export function getTodayHours() {
  const dayIndex = new Date().getDay(); // 0 Sun
  const map = [6, 0, 1, 2, 3, 4, 5]; // sun..sat -> hours index
  return hours[map[dayIndex]];
}
