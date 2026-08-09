import type { Metadata } from "next";
import { TreatmentDetail } from "@/components/TreatmentDetail";
import { getTreatmentCategory } from "@/content/services";
import { site } from "@/content/site";

const category = getTreatmentCategory("emergency")!;

export const metadata: Metadata = {
  title: "Dental Emergencies",
  description:
    "Same-day dental emergency appointments in Banbury where possible. Call 01295 261566.",
};

export default function EmergenciesPage() {
  return (
    <TreatmentDetail
      category={{ ...category, title: "Dental Emergencies" }}
      primaryCta={{ href: site.phoneHref, label: `Call ${site.phone}` }}
    />
  );
}
