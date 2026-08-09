import type { Metadata } from "next";
import { TeamOptionsClient } from "./TeamOptionsClient";

export const metadata: Metadata = {
  title: "Team designs (preview)",
  robots: { index: false, follow: false },
};

export default function TeamOptionsPage() {
  return <TeamOptionsClient />;
}
