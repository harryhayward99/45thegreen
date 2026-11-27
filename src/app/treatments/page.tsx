import type { Metadata } from "next";
import { TreatmentsDesignNumbered } from "@/components/treatments/TreatmentsIndexDesigns";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Private dental services in Banbury — general care, implants, cosmetic dentistry, family dentistry, Denplan and same-day emergencies at 45 The Green.",
  alternates: { canonical: "/treatments" },
};

/** Default until a treatments-options pick is chosen */
export default function TreatmentsPage() {
  return <TreatmentsDesignNumbered />;
}
