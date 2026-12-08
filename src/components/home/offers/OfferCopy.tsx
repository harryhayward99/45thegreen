import Link from "next/link";
import { site } from "@/content/site";
import type { Offer } from "@/components/home/offers/offersData";

export function OfferCopy({
  offer,
  showPhone = true,
}: {
  offer: Offer;
  showPhone?: boolean;
}) {
  return (
    <>
      <h3 className="font-display text-2xl tracking-tight text-ink sm:text-3xl">
        {offer.title}
      </h3>
      {offer.detail ? (
        <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
          {offer.detail}
        </p>
      ) : null}
      {offer.kind === "list" ? (
        <ul className="mt-4 space-y-2 text-base text-muted">
          {offer.bullets.map((item) => (
            <li key={item} className="flex gap-3">
              <span
                className="mt-2.5 h-px w-3 shrink-0 bg-forest"
                aria-hidden
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Link href={offer.href} className="btn btn-primary">
          {offer.cta}
        </Link>
        {showPhone ? (
          <p className="text-sm text-muted">
            Or call{" "}
            <a href={site.phoneHref} className="font-semibold text-forest">
              {site.phone}
            </a>
          </p>
        ) : null}
      </div>
    </>
  );
}
