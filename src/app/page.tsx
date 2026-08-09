import { AboutSection } from "@/components/home/AboutSection";
import { ContactSection } from "@/components/home/ContactSection";
import { GalleryStrip } from "@/components/home/GalleryStrip";
import { Hero } from "@/components/home/Hero";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { TreatmentsSection } from "@/components/home/TreatmentsSection";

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
