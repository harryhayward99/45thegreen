import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { googleReviewsSummary, reviews } from "@/content/reviews";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Patient reviews for 45 The Green Dental Practice in Banbury — calm, professional private dentistry trusted for over 100 years.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="What patients say"
        description={`Rated ${googleReviewsSummary.rating} on Google from ${googleReviewsSummary.count} reviews — a few recent words from people who trust us with their smile.`}
      />
      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {reviews.map((review, index) => (
              <Reveal key={review.id} delay={index * 0.06}>
                <blockquote className="rounded-[1.6rem] border border-line bg-white/85 p-6 shadow-[var(--shadow)]">
                  {review.source || review.date ? (
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                      {[review.source, review.date].filter(Boolean).join(" · ")}
                    </p>
                  ) : null}
                  <p className="mt-3 font-display text-2xl leading-snug tracking-tight text-ink sm:text-3xl">
                    “{review.quote}”
                  </p>
                  <footer className="mt-6 text-sm font-semibold text-forest">
                    {review.name}
                    <span className="ml-2 font-normal text-forest" aria-hidden>
                      ★★★★★
                    </span>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="rounded-[1.8rem] border border-line bg-white/90 p-6 text-center shadow-[var(--shadow)]">
              <p className="font-display text-4xl font-bold text-forest">
                {googleReviewsSummary.rating}
              </p>
              <p className="mt-1 tracking-wide text-forest" aria-hidden>
                ★★★★★
              </p>
              <p className="mt-2 text-sm text-muted">
                {googleReviewsSummary.count} {googleReviewsSummary.label}
              </p>
              <a
                href={googleReviewsSummary.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost mt-5"
              >
                See on Google
              </a>
              <div className="mx-auto mt-8 max-w-[220px] overflow-hidden rounded-2xl border border-line">
                <Image
                  src="/images/review-qr.jpg"
                  alt="QR code to leave a review"
                  width={440}
                  height={560}
                  className="h-auto w-full object-cover"
                />
              </div>
              <a
                href={googleReviewsSummary.writeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-6"
              >
                Leave a Google review
              </a>
              <a
                href={site.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-sm font-semibold text-forest hover:text-forest-deep"
              >
                @{site.instagram}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

