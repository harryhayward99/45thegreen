import type { Metadata } from "next";
import { TreatmentsDesignNumbered } from "@/components/treatments/TreatmentsIndexDesigns";

export const metadata: Metadata = {
  title: "Treatments",
  description:
    "General, restorative, cosmetic, family and emergency dentistry at 45 The Green in Banbury.",
};

/** Default until a treatments-options pick is chosen */
export default function TreatmentsPage() {
  return <TreatmentsDesignNumbered />;
}
