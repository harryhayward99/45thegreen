import type { Metadata } from "next";
import { TeamMintWash } from "@/components/team/TeamMintWash";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the dentists at 45 The Green Banbury — Tim Sunderland, Nazanin Ziaeefard, Dr Fady Michel Tadros and Dr Nader Al Homsi Mofti.",
};

export default function TeamPage() {
  return <TeamMintWash />;
}
