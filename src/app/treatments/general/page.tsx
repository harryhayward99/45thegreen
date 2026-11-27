import type { Metadata } from "next";
import { TreatmentDetail } from "@/components/TreatmentDetail";
import { getTreatmentCategory } from "@/content/services";

const category = getTreatmentCategory("general")!;

export const metadata: Metadata = {
  title: "General & Preventive Dentistry",
  description:
    "Private general and preventive dentistry in Banbury — check-ups, gum care, scale and polish, fillings and digital X-rays at 45 The Green.",
  alternates: { canonical: "/treatments/general" },
};

export default function GeneralTreatmentsPage() {
  return <TreatmentDetail category={category} />;
}
