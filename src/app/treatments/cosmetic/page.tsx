import type { Metadata } from "next";
import Link from "next/link";
import { ComparisonSlider } from "@/components/ComparisonSlider";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { cosmeticContent } from "@/content/services";
import { site } from "@/content/site";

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
    caption: "Whitening and smile refinement",
  },
  {
    before: "/images/practice/gallery-3.jpg",
    after: "/images/practice/gallery-4.jpg",
    caption: "Bonding and contouring",
  },
] as const;

const jumpLinks = [
  { id: "treatments", label: "Treatments" },
  { id: "results", label: "Results" },
  { id: "next", label: "Book" },
] as const;

export default function CosmeticPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={cosmeticContent.title}
        description={cosmeticContent.lead}
        backToServices
      />

      <section className="border-b border-line bg-white">
        <div className="container-page flex flex-wrap gap-2 py-4">
          {jumpLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="rounded-full border border-line bg-bg-deep/40 px-3.5 py-1.5 text-sm font-semibold text-ink transition hover:border-forest/30 hover:bg-white"
            >
              {link.label}
            </a>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
              {cosmeticContent.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <div id="treatments" className="mt-12 scroll-mt-32">
            <Reveal>
              <h2 className="font-display text-3xl tracking-tight text-ink">
                Cosmetic options
              </h2>
              <p className="mt-2 max-w-2xl text-base text-muted">
                Each option is planned around your features, bite and goals —
                natural-looking results first.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {cosmeticContent.items.map((item, index) => (
                  <article
                    key={item.title}
                    className="rounded-[1.4rem] border border-line bg-white/90 p-5"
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
            </Reveal>
          </div>

          <div id="results" className="mt-16 scroll-mt-32">
            <Reveal>
              <h2 className="font-display text-3xl tracking-tight text-ink">
                Smile results
              </h2>
              <p className="mt-2 max-w-2xl text-base text-muted">
                Drag the slider to compare before and after. Every smile plan is
                tailored — from whitening to bonding, veneers and alignment.
              </p>
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {smilePairs.map((pair) => (
                  <ComparisonSlider
                    key={`${pair.before}-${pair.after}`}
                    before={pair.before}
                    after={pair.after}
                    caption={pair.caption}
                  />
                ))}
              </div>
            </Reveal>
          </div>

          <div id="next" className="mt-16 scroll-mt-32">
            <Reveal>
              <div className="rounded-[1.75rem] border border-line bg-bg-deep/40 p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
                <div>
                  <h2 className="font-display text-2xl text-ink sm:text-3xl">
                    Ready to talk through a smile plan?
                  </h2>
                  <p className="mt-2 max-w-xl text-muted">
                    Start with a new-patient consultation or ask about whitening
                    and cosmetic options at your next visit.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
                  <Link href="/treatments/new-patient" className="btn btn-primary">
                    New patient visit
                  </Link>
                  <a href={site.phoneHref} className="btn btn-ghost">
                    Call {site.phone}
                  </a>
                  <Link href="/fees" className="btn btn-ghost">
                    Fees
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
