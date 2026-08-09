import type { Metadata } from "next";
import { HeroOptionsClient } from "./HeroOptionsClient";

export const metadata: Metadata = {
  title: "Hero options (preview)",
  robots: { index: false, follow: false },
};

export default function HeroOptionsPage() {
  return <HeroOptionsClient />;
}
