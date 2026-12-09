import Link from "next/link";
import { GoogleIcon } from "@/components/icons/GoogleIcon";
import { googleReviewsSummary } from "@/content/reviews";
import { site } from "@/content/site";

export function LandingRating({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <a
      href={googleReviewsSummary.writeUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Rated ${googleReviewsSummary.rating} from ${googleReviewsSummary.count} Google reviews`}
      className={`inline-flex items-center gap-1.5 text-[0.8rem] ${
        light ? "text-[#e7f3eb]/90" : "text-muted"
      } ${className}`}
    >
      <GoogleIcon className="h-3.5 w-3.5 shrink-0" />
      <span
        className={`font-display font-bold ${light ? "text-[#f4fff7]" : "text-ink"}`}
      >
        {googleReviewsSummary.rating}
      </span>
      <span className="tracking-tight text-[#f4b400]" aria-hidden>
        ★★★★★
      </span>
      <span aria-hidden>·</span>
      <span>{googleReviewsSummary.count} Google reviews</span>
    </a>
  );
}

export function LandingCtas({
  variant = "pair",
  light = false,
}: {
  variant?: "pair" | "solid-first" | "underline";
  light?: boolean;
}) {
  if (variant === "underline") {
    return (
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link
          href="/contact"
          className={`font-ui inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-semibold tracking-wide ${
            light
              ? "bg-[#f4fff7] text-forest-deep hover:bg-white"
              : "bg-gold text-white hover:bg-gold-hover"
          }`}
        >
          Enquire
        </Link>
        <a
          href={site.phoneHref}
          aria-label={`Call ${site.phone}`}
          className={`font-ui text-sm font-semibold tracking-wide underline underline-offset-4 transition ${
            light
              ? "text-[#f4fff7] decoration-[#e7f3eb]/45 hover:decoration-[#f4fff7]"
              : "text-forest decoration-forest/35 hover:decoration-forest"
          }`}
        >
          {site.phone}
        </a>
      </div>
    );
  }

  const enquireFirst = variant === "solid-first";

  const enquire = (
    <Link
      href="/contact"
      className={`font-ui inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-semibold tracking-wide ${
        light
          ? "bg-[#f4fff7] text-forest-deep hover:bg-white"
          : "bg-gold text-white hover:bg-gold-hover"
      }`}
    >
      Enquire
    </Link>
  );

  const phone = (
    <a
      href={site.phoneHref}
      aria-label={`Call ${site.phone}`}
      className={`font-ui inline-flex h-11 items-center justify-center rounded-full border bg-transparent px-5 text-sm font-semibold tracking-wide ${
        light
          ? "border-[#e7f3eb]/75 text-[#f4fff7]"
          : "border-forest text-forest"
      }`}
    >
      {site.phone}
    </a>
  );

  return (
    <div className="flex flex-row flex-wrap gap-3">
      {enquireFirst ? (
        <>
          {enquire}
          {phone}
        </>
      ) : (
        <>
          {phone}
          {enquire}
        </>
      )}
    </div>
  );
}

export const landingHeadline = (
  <>
    Private dentist
    <br />
    <span className="font-lead italic">in Banbury</span>
  </>
);

export const landingBody =
  "Trusted private dental care for over 100 years — check-ups, cosmetics, implants and same-day emergencies. New patients welcome.";
