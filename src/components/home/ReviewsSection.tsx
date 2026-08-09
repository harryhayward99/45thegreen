import Link from "next/link";
import { reviews } from "@/content/reviews";
import { Reveal } from "@/components/Reveal";

export function ReviewsSection() {
  return (
    <section id="reviews" className="section-pad scroll-mt-24">
      <div className="container-page">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Reviews</p>
              <h2 className="mt-3 max-w-xl font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
                Patients who feel looked after
              </h2>
            </div>
            <Link href="/reviews" className="btn btn-primary shrink-0">
              More reviews
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={review.id} delay={index * 0.07}>
              <blockquote className="flex h-full flex-col justify-between rounded-[1.6rem] border border-line bg-white/80 p-6">
                <p className="font-display text-2xl leading-snug tracking-tight text-ink">
                  “{review.quote}”
                </p>
                <footer className="mt-8">
                  <div className="text-sm font-semibold text-forest">
                    {review.name}
                  </div>
                  {review.title ? (
                    <div className="text-xs uppercase tracking-[0.14em] text-muted">
                      {review.title}
                    </div>
                  ) : null}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
