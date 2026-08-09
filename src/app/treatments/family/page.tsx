import type { Metadata } from "next";
import { TreatmentDetail } from "@/components/TreatmentDetail";
import { getTreatmentCategory } from "@/content/services";

const category = getTreatmentCategory("family")!;

export const metadata: Metadata = {
  title: category.title,
  description: category.summary,
};

export default function FamilyTreatmentsPage() {
  return <TreatmentDetail category={category} />;
}
