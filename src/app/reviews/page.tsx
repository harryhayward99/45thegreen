import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { reviews } from "@/content/reviews";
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
        description="A few words from people who trust us with their smile — and travel to Banbury for the care."
      />
      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {reviews.map((review, index) => (
              <Reveal key={review.id} delay={index * 0.06}>
                <blockquote className="rounded-[1.6rem] border border-line bg-white/85 p-6">
                  <p className="font-display text-2xl leading-snug tracking-tight text-ink sm:text-3xl">
                    “{review.quote}”
                  </p>
                  <footer className="mt-6 text-sm font-semibold text-forest">
                    {review.name}
                    {review.title ? (
                      <span className="ml-2 font-normal uppercase tracking-[0.14em] text-muted">
                        {review.title}
                      </span>
                    ) : null}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="rounded-[1.8rem] border border-line bg-white/90 p-6 text-center shadow-[var(--shadow)]">
              <h2 className="font-display text-2xl text-ink">
                Thanks for visiting
              </h2>
              <p className="mt-2 text-sm text-muted">
                Scan below to leave us a review — or follow daily updates on
                Instagram.
              </p>
              <div className="mx-auto mt-6 max-w-[220px] overflow-hidden rounded-2xl border border-line">
                <Image
                  src="/images/review-qr.jpg"
                  alt="QR code to leave a review"
                  width={440}
                  height={560}
                  className="h-auto w-full object-cover"
                />
              </div>
              <a
                href={site.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-6"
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
