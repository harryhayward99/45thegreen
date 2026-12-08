import type { Metadata } from "next";
import { AboutSection } from "@/components/home/AboutSection";
import { ContactSection } from "@/components/home/ContactSection";
import { Hero } from "@/components/home/Hero";
import { PromoStrip } from "@/components/home/PromoStrip";
import { OffersSegmentStage } from "@/components/home/offers/OffersSegmentStage";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { SocialSection } from "@/components/home/SocialSection";
import { TreatmentsSection } from "@/components/home/TreatmentsSection";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: {
    absolute: `${site.legalName} | Private Dentist Banbury`,
  },
  description: site.description,
  keywords: [
    "private dentist Banbury",
    "45 The Green Dental Practice",
    "dental implants Banbury",
    "cosmetic dentist Banbury",
    "Denplan Banbury",
    "emergency dentist Banbury",
    "new patient dentist Banbury",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${site.legalName} | Private Dentist Banbury`,
    description: site.description,
    url: "/",
    images: [
      {
        url: "/images/hero.jpg",
        width: 4794,
        height: 3196,
        alt: "45 The Green Dental Practice exterior in Banbury",
      },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="hidden md:block">
        <PromoStrip />
      </div>
      <OffersSegmentStage />
      <AboutSection />
      <TreatmentsSection />
      <ReviewsSection />
      <ContactSection />
      <SocialSection />
    </>
  );
}
