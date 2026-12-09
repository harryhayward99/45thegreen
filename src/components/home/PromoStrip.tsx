import { site } from "@/content/site";

const items = [
  `New patient consultation £${site.newPatientFee}`,
  "Full exam",
  "X-rays",
  "Oral cancer screening",
  "Same-day emergency patients",
];

type PromoStripProps = {
  /** Sit over the hero photo at the bottom of the viewport */
  overlay?: boolean;
};

export function PromoStrip({ overlay = false }: PromoStripProps) {
  const loop = [...items, ...items];
  return (
    <div
      className={
        overlay
          ? "h-12 border-t border-white/40 bg-[color-mix(in_srgb,#f0f3f1_62%,transparent)] backdrop-blur-lg"
          : "h-12 border-y border-[#d4d8d5] bg-[#fbfcfa]"
      }
    >
      <div className="marquee w-full">
        <div className="marquee-track">
          {loop.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex h-full items-center gap-2 text-sm font-semibold uppercase leading-none tracking-[0.14em] text-forest"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-forest/45" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
