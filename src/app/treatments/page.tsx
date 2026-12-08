import type { Metadata } from "next";
import { TreatmentsIndex } from "@/components/treatments/TreatmentsIndex";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Private dental services in Banbury — new patient visits, general care, implants, cosmetic dentistry, family dentistry, Denplan and same-day emergencies at 45 The Green.",
  alternates: { canonical: "/treatments" },
};

export default function TreatmentsPage() {
  return <TreatmentsIndex />;
}
