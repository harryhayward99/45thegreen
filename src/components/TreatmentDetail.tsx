import Link from "next/link";
import type { ReactNode } from "react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { TreatmentBackLink } from "@/components/TreatmentBackLink";
import type { TreatmentCategory } from "@/content/services";
import { site } from "@/content/site";

type TreatmentDetailProps = {
  category: TreatmentCategory;
  children?: ReactNode;
  primaryCta?: { href: string; label: string };
};

export function TreatmentDetail({
  category,
  children,
  primaryCta,
}: TreatmentDetailProps) {
  return (
    <>
      <PageHero
        eyebrow="Treatments"
        title={category.title}
        description={category.lead}
      />
      <section className="section-pad">
        <div className="container-page">
          <Reveal y={12}>
            <TreatmentBackLink />
          </Reveal>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <Reveal>
              <div className="space-y-4 text-lg leading-relaxed text-muted">
                {category.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <ul className="mt-8 grid gap-2 sm:grid-cols-2">
                {category.items.map((item) => (
                  <li key={item.title} className="text-sm font-semibold text-ink">
                    <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-mint align-middle" />
                    {item.title}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                {primaryCta ? (
                  primaryCta.href.startsWith("/") ? (
                    <Link href={primaryCta.href} className="btn btn-primary">
                      {primaryCta.label}
                    </Link>
                  ) : (
                    <a href={primaryCta.href} className="btn btn-primary">
                      {primaryCta.label}
                    </a>
                  )
                ) : (
                  <a href={site.phoneHref} className="btn btn-primary">
                    Call {site.phone}
                  </a>
                )}
                <Link href="/contact" className="btn btn-ghost">
                  Request a callback
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[1.75rem] border border-line bg-white/80 p-6">
                <h2 className="font-display text-2xl font-extrabold text-ink">
                  At a glance
                </h2>
                <ul className="mt-4 space-y-3">
                  {category.highlights.map((item) => (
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

          {children}
        </div>
      </section>
    </>
  );
}
