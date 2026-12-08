import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ReviewsBrowser } from "@/components/reviews/ReviewsBrowser";
import { googleReviewsSummary, reviews } from "@/content/reviews";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Patient reviews for 45 The Green Dental Practice in Banbury — Google and website testimonials for emergencies, Denplan, families, cosmetic care and more.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="What patients say"
        description={`Rated ${googleReviewsSummary.rating} on Google from ${googleReviewsSummary.count} reviews — browse strong Google quotes and the testimonials published on 45thegreen.com.`}
      />
      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <ReviewsBrowser reviews={reviews} />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[1.8rem] border border-line bg-white/90 p-6 text-center shadow-[var(--shadow)] lg:sticky lg:top-28">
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
