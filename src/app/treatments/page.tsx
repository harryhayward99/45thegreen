import type { Metadata } from "next";
import { TreatmentsDesignNumbered } from "@/components/treatments/TreatmentsIndexDesigns";

export const metadata: Metadata = {
  title: "Treatments",
  description:
    "Private dental treatments in Banbury — general care, implants, cosmetic dentistry, family dentistry and same-day emergencies at 45 The Green.",
  alternates: { canonical: "/treatments" },
};

/** Default until a treatments-options pick is chosen */
export default function TreatmentsPage() {
  return <TreatmentsDesignNumbered />;
}
