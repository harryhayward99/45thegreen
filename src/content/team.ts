export type Dentist = {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  gdc: string;
  image: string;
  bio: string[];
};

export const team: Dentist[] = [
  {
    id: "tim",
    name: "Tim Sunderland",
    role: "Principal Dentist",
    qualifications: "BDS (University of Birmingham)",
    gdc: "59433",
    image: "/images/team/tim.jpg",
    bio: [
      "Tim has over 30 years of experience in restorative and general dentistry. He leads the clinical team and ensures every patient receives the highest standards of care.",
      "Tim’s calm and practical approach, combined with his attention to detail, has earned him the trust of families across Oxfordshire.",
    ],
  },
  {
    id: "nazanin",
    name: "Nazanin Ziaeefard",
    role: "Associate Dentist",
    qualifications:
      "B Dent Sc (Trinity College Dublin), MSc Biomaterials and Tissue Engineering (UCL)",
    gdc: "269293",
    image: "/images/team/nazanin.jpg",
    bio: [
      "Naz provides modern, minimally invasive dentistry with a focus on long-term oral health and aesthetics. She takes great care to ensure patients feel confident and supported at every stage of their treatment.",
      "Her kind nature and meticulous approach make her especially popular with patients seeking gentle, high-quality care.",
    ],
  },
  {
    id: "fady",
    name: "Dr Fady Michel Tadros",
    role: "Associate Dentist",
    qualifications:
      "BDS, MFDS RCSEd, MSc (Oral & Maxillofacial Surgery), MSc (Oral Implantology)",
    gdc: "304544",
    image: "/images/team/fady.jpg",
    bio: [
      "Dr Fady Tadros is a highly skilled and dedicated dentist with over a decade of clinical experience, providing high-quality care across a broad range of dental disciplines.",
      "He earned his Bachelor of Dental Surgery (BDS) from Alexandria University, Egypt in 2012, followed by the Membership of the Faculty of Dental Surgery (MFDS) from the Royal College of Surgeons of Edinburgh in 2016. He then pursued advanced postgraduate training, completing a Master’s degree in Oral and Maxillofacial Surgery at Alexandria University in 2021, and a Master’s degree in Oral Implantology from Cardiff University in 2022.",
      "In addition to his specialist training, Dr Fady has received comprehensive courses in restorative and aesthetic dentistry, including fillings, root canal treatments, composite bonding, teeth whitening, and fixed prosthodontics. He combines his strong surgical background with an eye for aesthetics to provide patients with functional, natural-looking results.",
      "Known for his gentle and professional approach, he ensures every patient feels comfortable and well-informed throughout their treatment journey. He is committed to continuous professional development and the delivery of modern, evidence-based dental care.",
    ],
  },
  {
    id: "nader",
    name: "Dr Nader Al Homsi Mofti",
    role: "Associate Dentist",
    qualifications:
      "BDS (European University of Madrid), MSc Implantology (Cardiff University)",
    gdc: "268045",
    image: "/images/team/nader.jpg",
    bio: [
      "Nader has joined in and is already a valued part of the clinical team. He is an exceptionally dedicated and compassionate dentist with extensive experience across fully private practices in both the UK and Europe.",
      "With a special interest in surgical and aesthetic dentistry, he brings advanced expertise in implant placement, aligner therapy, smile design, and restorative care. His work focuses on achieving long-lasting, natural-looking results through a combination of clinical precision and artistic attention to detail.",
      "Nader has a particular passion for helping patients regain confidence in their smiles — whether through full-mouth rehabilitation, cosmetic enhancement, or minimally invasive techniques.",
      "His calm, caring manner and patient-centred approach make him an excellent fit for our philosophy at 45 The Green, where comfort, trust, and excellence are at the heart of everything we do. We are delighted that Nader has chosen 45 The Green as the place he hopes to call home for many years to come.",
    ],
  },
];
