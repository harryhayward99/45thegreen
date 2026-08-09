import type { Metadata } from "next";
import { TreatmentsOptionsClient } from "./TreatmentsOptionsClient";

export const metadata: Metadata = {
  title: "Treatments designs (preview)",
  robots: { index: false, follow: false },
};

export default function TreatmentsOptionsPage() {
  return <TreatmentsOptionsClient />;
}
