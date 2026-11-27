import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { TreatmentDetail } from "@/components/TreatmentDetail";
import { getTreatmentCategory } from "@/content/services";

const category = getTreatmentCategory("restorative")!;

export const metadata: Metadata = {
  title: "Restorative & Advanced Dentistry",
  description:
    "Restorative dentistry in Banbury — implants, crowns, bridges, dentures and oral surgery at 45 The Green.",
  alternates: { canonical: "/treatments/restorative" },
};

export default function RestorativeTreatmentsPage() {
  return (
    <TreatmentDetail
      category={category}
      primaryCta={{ href: "/treatments/implants", label: "Dental implants" }}
    >
      <Reveal>
        <div className="mt-12 border-t border-line pt-8">
          <p className="text-base text-muted">
            Want the detail on implant planning, grafting and fees?
          </p>
          <Link
            href="/treatments/implants"
            className="mt-3 inline-flex text-sm font-bold text-forest hover:text-forest-deep"
          >
            View dental implants →
          </Link>
        </div>
      </Reveal>
    </TreatmentDetail>
  );
}
