import Link from "next/link";
import { ChevronIcon } from "@/components/icons/ChevronIcon";

export function TreatmentBackLink() {
  return (
    <Link
      href="/treatments"
      className="inline-flex items-center gap-2 text-sm font-bold text-forest transition hover:text-forest-deep"
    >
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-bg-deep text-forest">
        <ChevronIcon direction="left" className="h-3.5 w-3.5" />
      </span>
      Back to treatments
    </Link>
  );
}
