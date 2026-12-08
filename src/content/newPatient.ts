export const newPatient = {
  title: "Your first visit",
  lead: "A clear £99 new-patient consultation — full exam, X-rays where needed, oral cancer screening, and time to plan your care.",
  fee: 99,
  deposit: 40,
  duration: "About 45–60 minutes",
  steps: [
    {
      title: "Book and confirm",
      body: "Call, enquire online, or pop in. When your appointment is confirmed, the practice takes a £40 booking deposit. It is fully credited after your visit. We do not collect card details on this website.",
    },
    {
      title: "Arrive and settle in",
      body: "Free parking is behind the practice via Crouch Street. Check in at reception, share medical history and any medicines, and tell us if you feel nervous — we will go at your pace.",
    },
    {
      title: "Full examination",
      body: "Your clinician completes a detailed dental and gum health review, oral cancer screening, and initial X-rays where needed, with time to talk through findings clearly.",
    },
    {
      title: "Plan what comes next",
      body: "You leave with a clear picture of your oral health and options — pay as you go, Denplan Care or Essentials, or further treatment if needed. No pressure and no hidden costs.",
    },
  ],
  bring: [
    "A list of current medicines and relevant medical history",
    "Previous dental notes or X-rays if you have them",
    "Your Denplan or insurance details if you already have cover",
    "Questions you want to ask — write them down if it helps",
  ],
  nervous: [
    "Tell reception when you book that you feel anxious",
    "We explain each step before we start and can pause anytime",
    "IV sedation is available from £500 per session plus treatment when appropriate",
    "Chaperones are available on request",
  ],
  payment: [
    "New-patient consultation: £99",
    "£40 booking deposit, credited after your appointment",
    "Pay as you go, or join Denplan Care / Essentials from £15.20 a month",
    "Larger plans can be discussed with clear written estimates first",
  ],
} as const;
