import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BeforeAfter } from "@/components/BeforeAfter";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { TreatmentBackLink } from "@/components/TreatmentBackLink";
import { cosmeticContent } from "@/content/services";

export const metadata: Metadata = {
  title: "Cosmetic Dentistry",
  description:
    "Cosmetic dentistry in Banbury — whitening from £410, bonding, veneers, Invisalign and smile makeovers at 45 The Green.",
  alternates: { canonical: "/treatments/cosmetic" },
};

const smilePairs = [
  {
    before: "/images/practice/gallery-1.jpg",
    after: "/images/practice/gallery-2.jpg",
  },
  {
    before: "/images/practice/gallery-3.jpg",
    after: "/images/practice/gallery-4.jpg",
  },
] as const;

export default function CosmeticPage() {
  return (
    <>
      <PageHero
        eyebrow="Treatments"
        title={cosmeticContent.title}
        description={cosmeticContent.lead}
      />

      <section className="section-pad bg-bg-deep/30">
        <div className="container-page">
          <Reveal y={12}>
            <TreatmentBackLink />
          </Reveal>
          <div className="mt-8">
            <Reveal>
              <BeforeAfter
                pairs={[...smilePairs]}
                title="Smile transformations"
                description="Real patient results from cosmetic care at 45 The Green. Every smile plan is tailored — from whitening to bonding, veneers and alignment."
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-line">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem]">
              <Image
                src="/images/practice/emotive.jpg"
                alt="Confident smile after cosmetic dentistry"
                width={900}
                height={1100}
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              {cosmeticContent.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-8 grid gap-2 sm:grid-cols-2">
              {cosmeticContent.highlights.map((item) => (
                <li
                  key={item}
                  className="text-sm font-semibold text-ink"
                >
                  <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-mint align-middle" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Talk to us
              </Link>
              <Link href="/fees" className="btn btn-ghost">
                See whitening fees
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
