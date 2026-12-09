import { GoogleIcon } from "@/components/icons/GoogleIcon";
import { googleReviewsSummary } from "@/content/reviews";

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

export const landingBody =
  "Trusted private dental care for over 100 years — check-ups, cosmetics, implants and same-day emergencies. New patients welcome.";
