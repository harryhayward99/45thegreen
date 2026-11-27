import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { TreatmentBackLink } from "@/components/TreatmentBackLink";
import { denplan } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Denplan",
  description:
    "Denplan Care and Essentials from £15.20 a month at 45 The Green Banbury — spread the cost of private dentistry with 10% off treatments.",
  alternates: { canonical: "/treatments/denplan" },
};

const highlights = [
  "Denplan Care and Denplan Essentials",
  "Monthly budgeting for routine care",
  "From £15.20 per month",
  "10% treatment discount for members",
  "Denplan Excel accredited practice",
];

export default function DenplanPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={denplan.title}
        description="Choose Denplan Care or Denplan Essentials to budget monthly and keep oral health on track."
      />
      <section className="section-pad">
        <div className="container-page">
          <Reveal y={12}>
            <TreatmentBackLink />
          </Reveal>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <Reveal>
              <p className="text-lg leading-relaxed text-muted">{denplan.body}</p>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Join from £15.20 per month. We are proud to be among the largest
                Denplan Care providers in Oxfordshire and an accredited Denplan
                Excel practice. Members also receive 10% off many treatments.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-primary">
                  Enquire about Denplan
                </Link>
                <a
                  href={site.denplanEssentialsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  Denplan Essentials
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[1.75rem] border border-line bg-white/80 p-6 shadow-[var(--shadow)]">
                <h2 className="font-display text-2xl font-extrabold text-ink">
                  At a glance
                </h2>
                <ul className="mt-4 space-y-3">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="border-b border-line/70 pb-3 text-sm font-medium text-ink last:border-0 last:pb-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
