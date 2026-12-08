import Link from "next/link";
import type { ReactNode } from "react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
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
        eyebrow="Services"
        title={category.title}
        description={category.lead}
        backToServices
      />

      <section className="border-b border-line bg-white">
        <div className="container-page flex flex-wrap gap-2 py-4">
          <a
            href="#overview"
            className="rounded-full border border-line bg-bg-deep/40 px-3.5 py-1.5 text-sm font-semibold text-ink transition hover:border-forest/30 hover:bg-white"
          >
            Overview
          </a>
          <a
            href="#whats-included"
            className="rounded-full border border-line bg-bg-deep/40 px-3.5 py-1.5 text-sm font-semibold text-ink transition hover:border-forest/30 hover:bg-white"
          >
            What’s included
          </a>
          <a
            href="#at-a-glance"
            className="rounded-full border border-line bg-bg-deep/40 px-3.5 py-1.5 text-sm font-semibold text-ink transition hover:border-forest/30 hover:bg-white"
          >
            At a glance
          </a>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <Reveal>
                <div id="overview" className="scroll-mt-32">
                  <div className="space-y-4 text-lg leading-relaxed text-muted">
                    {category.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <div id="whats-included" className="mt-12 scroll-mt-32">
                  <h2 className="font-display text-3xl tracking-tight text-ink">
                    What’s included
                  </h2>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {category.items.map((item, index) => (
                      <article
                        key={item.title}
                        className="rounded-[1.35rem] border border-line bg-white/90 p-5 transition hover:border-forest/25"
                      >
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-forest">
                          {String(index + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-2 font-display text-xl text-ink">
                          {item.title}
                        </h3>
                        {item.description ? (
                          <p className="mt-2 text-sm leading-relaxed text-muted">
                            {item.description}
                          </p>
                        ) : null}
                      </article>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="mt-10 flex flex-wrap gap-3">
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
                    Enquire
                  </Link>
                  <Link href="/fees" className="btn btn-ghost">
                    Fee guide
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.08}>
              <aside
                id="at-a-glance"
                className="scroll-mt-32 rounded-[1.75rem] border border-line bg-forest px-6 py-7 text-[#f4fff7] lg:sticky lg:top-28"
              >
                <h2 className="font-display text-2xl font-extrabold">
                  At a glance
                </h2>
                <ul className="mt-5 space-y-3">
                  {category.highlights.map((item) => (
                    <li
                      key={item}
                      className="border-b border-white/15 pb-3 text-sm font-medium last:border-0 last:pb-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/treatments/new-patient"
                  className="mt-6 inline-flex text-sm font-semibold text-[#f4fff7] underline decoration-white/40 underline-offset-4 hover:decoration-white"
                >
                  New patient visit
                </Link>
              </aside>
            </Reveal>
          </div>

          {children}
        </div>
      </section>
    </>
  );
}
