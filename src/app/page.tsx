import type { Metadata } from "next";
import { AboutSection } from "@/components/home/AboutSection";
import { ContactSection } from "@/components/home/ContactSection";
import { GalleryStrip } from "@/components/home/GalleryStrip";
import { Hero } from "@/components/home/Hero";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { TreatmentsSection } from "@/components/home/TreatmentsSection";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: {
    absolute: `${site.legalName} | Private Dentist Banbury`,
  },
  description: site.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${site.legalName} | Private Dentist Banbury`,
    description: site.description,
    url: site.url,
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
      <AboutSection />
      <GalleryStrip />
      <TreatmentsSection />
      <ReviewsSection />
      <ContactSection />
    </>
  );
}
