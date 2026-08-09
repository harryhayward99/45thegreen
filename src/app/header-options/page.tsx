import type { Metadata } from "next";
import { HeaderOptionsClient } from "./HeaderOptionsClient";

export const metadata: Metadata = {
  title: "Header options (preview)",
  robots: { index: false, follow: false },
};

export default function HeaderOptionsPage() {
  return <HeaderOptionsClient />;
}
