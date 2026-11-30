import type { Metadata } from "next";
import { AboutSection } from "@/components/current-home/AboutSection";
import { ContactSection } from "@/components/current-home/ContactSection";
import { Hero } from "@/components/current-home/Hero";
import { OffersSection } from "@/components/current-home/OffersSection";
import { SocialSection } from "@/components/current-home/SocialSection";
import { TreatmentsSection } from "@/components/current-home/TreatmentsSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";

export const metadata: Metadata = {
  title: "Current homepage",
  robots: { index: false, follow: false },
};

/** Homepage as it was live, kept so the practice can choose to stay with it. */
export default function CurrentHomePage() {
  return (
    <>
      <Hero />
      <OffersSection />
      <AboutSection />
      <TreatmentsSection />
      <ReviewsSection />
      <ContactSection />
      <SocialSection />
    </>
  );
}
