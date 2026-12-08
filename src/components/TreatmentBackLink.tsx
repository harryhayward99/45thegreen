import Link from "next/link";
import { ChevronIcon } from "@/components/icons/ChevronIcon";

type TreatmentBackLinkProps = {
  /** Compact circle for page heroes, beside the eyebrow */
  variant?: "inline" | "hero";
};

export function TreatmentBackLink({
  variant = "inline",
}: TreatmentBackLinkProps) {
  if (variant === "hero") {
    return (
      <Link
        href="/treatments"
        aria-label="Back to services"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bg-deep text-forest transition hover:bg-forest hover:text-[#f4fff7]"
      >
        <ChevronIcon direction="left" className="h-3.5 w-3.5" />
      </Link>
    );
  }

  return (
    <Link
      href="/treatments"
      className="inline-flex items-center gap-2 text-sm font-bold text-forest transition hover:text-forest-deep"
    >
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-bg-deep text-forest">
        <ChevronIcon direction="left" className="h-3.5 w-3.5" />
      </span>
      Back to services
    </Link>
  );
}
