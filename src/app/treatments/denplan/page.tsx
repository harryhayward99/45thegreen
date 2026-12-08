import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { denplan } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Denplan",
  description:
    "Denplan Care and Essentials from £15.20 a month at 45 The Green Banbury — spread the cost of private dentistry with 10% off treatments.",
  alternates: { canonical: "/treatments/denplan" },
};

export default function DenplanPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={denplan.title}
        description="Choose Denplan Care or Denplan Essentials to budget monthly and keep oral health on track."
        backToServices
      />
      <section className="section-pad">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <Reveal>
              <p className="text-lg leading-relaxed text-muted">{denplan.body}</p>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Join from £15.20 per month. We are proud to be the largest
                Denplan Care provider in Oxfordshire and an accredited Denplan
                Excel practice. Members on Essentials also receive 10% off many
                treatments.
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
                  Essentials comparison
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <aside className="rounded-[1.75rem] border border-line bg-forest px-6 py-7 text-[#f4fff7]">
                <h2 className="font-display text-2xl font-extrabold">
                  Why patients join
                </h2>
                <ul className="mt-5 space-y-3 text-sm font-medium">
                  <li className="border-b border-white/15 pb-3">
                    Monthly budgeting for routine care
                  </li>
                  <li className="border-b border-white/15 pb-3">
                    From £15.20 per month
                  </li>
                  <li className="border-b border-white/15 pb-3">
                    10% treatment discount on Essentials
                  </li>
                  <li>Denplan Excel accredited practice</li>
                </ul>
              </aside>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {denplan.plans.map((plan, index) => (
              <Reveal key={plan.id} delay={index * 0.05}>
                <article className="h-full rounded-[1.6rem] border border-line bg-white/90 p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-forest">
                    {plan.from}
                  </p>
                  <h2 className="mt-2 font-display text-2xl text-ink">
                    {plan.name}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {plan.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-sm text-muted">
                    {plan.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span
                          className="mt-2 h-px w-3.5 shrink-0 bg-forest"
                          aria-hidden
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
