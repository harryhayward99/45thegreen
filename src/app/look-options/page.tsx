import type { Metadata } from "next";
import { lookFonts } from "./fonts";
import { LookOptionsClient } from "./LookOptionsClient";

export const metadata: Metadata = {
  title: "Look options (preview)",
  robots: { index: false, follow: false },
};

export default function LookOptionsPage() {
  const fontClasses = {
    1: `${lookFonts[1].display.variable} ${lookFonts[1].sans.variable}`,
    2: `${lookFonts[2].display.variable} ${lookFonts[2].sans.variable}`,
    3: `${lookFonts[3].display.variable} ${lookFonts[3].sans.variable}`,
    4: `${lookFonts[4].display.variable} ${lookFonts[4].sans.variable}`,
    5: `${lookFonts[5].display.variable} ${lookFonts[5].sans.variable}`,
  };

  return <LookOptionsClient fontClasses={fontClasses} />;
}
