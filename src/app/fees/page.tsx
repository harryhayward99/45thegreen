import type { Metadata } from "next";
import Link from "next/link";
import { FeeTabs } from "@/components/FeeTabs";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Prices",
  description:
    "Private dental fee guide for 45 The Green Banbury. New patient consultation £99 including exam, X-rays and oral cancer screening. Updated June 2026.",
  alternates: { canonical: "/fees" },
};

export default function FeesPage() {
  return (
    <>
      <PageHero
        eyebrow="Prices"
        title="Transparent private fees"
        description={`New patient consultation £${site.newPatientFee} — full exam, X-rays and oral cancer screening. The practice arranges a £${site.bookingDeposit} deposit when they confirm a booking. ${site.noPaymentNotice}`}
      />
      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <FeeTabs />
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted">
              Fees are a guide and may vary depending on clinical needs. Denplan
              Care and Essentials members may receive plan benefits and discounts.
              Prefer to talk it through?{" "}
              <Link href="/contact" className="font-semibold text-forest">
                Get in touch
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
