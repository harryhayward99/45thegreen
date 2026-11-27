import type { Metadata } from "next";
import { PageDirectionsClient } from "./PageDirectionsClient";

export const metadata: Metadata = {
  title: "Homepage directions (preview)",
  robots: { index: false, follow: false },
};

export default function PageDirectionsPage() {
  return <PageDirectionsClient />;
}
