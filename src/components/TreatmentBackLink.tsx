import Link from "next/link";

export function TreatmentBackLink() {
  return (
    <Link
      href="/treatments"
      className="inline-flex items-center gap-2 text-sm font-bold text-forest transition hover:text-forest-deep"
    >
      <span aria-hidden className="text-base leading-none">
        ←
      </span>
      Back to treatments
    </Link>
  );
}
