import type { Metadata } from "next";
import { TreatmentDetail } from "@/components/TreatmentDetail";
import { getTreatmentCategory } from "@/content/services";

const category = getTreatmentCategory("family")!;

export const metadata: Metadata = {
  title: "Family Dentistry",
  description:
    "Family dentistry in Banbury for children, teens and students — gentle check-ups, sealants and prevention-first care at 45 The Green.",
  alternates: { canonical: "/treatments/family" },
};

export default function FamilyTreatmentsPage() {
  return <TreatmentDetail category={category} />;
}
