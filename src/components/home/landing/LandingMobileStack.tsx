import { HeroBuildingFrame } from "@/components/home/HeroBuildingFrame";
import { LandingRating } from "@/components/home/landing/LandingShared";

/**
 * Previous phone landing (stacked frame + centred copy).
 * Kept so we can switch back via Hero if needed.
 */
export function LandingMobileStack() {
  return (
    <section className="relative flex h-[100svh] max-h-[100svh] flex-col overflow-hidden bg-[#f4f7f5] md:hidden">
      <div className="relative z-10 h-[45svh] min-h-[14rem] shrink-0 px-3 pt-3">
        <HeroBuildingFrame className="h-full" />
      </div>

      <div className="relative z-20 flex min-h-0 flex-1 flex-col justify-center overflow-hidden px-5 pb-[calc(2.75rem+2*max(1.65rem,env(safe-area-inset-bottom)+0.75rem))] pt-4">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-[10px] z-[5] border border-forest/30"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-5 z-0 select-none font-display text-[clamp(7.5rem,36vw,11rem)] font-extrabold leading-none tracking-[-0.09em] text-forest/[0.07]"
        >
          45
        </span>
        <div className="relative z-10 mx-auto flex w-full max-w-[20rem] flex-col items-center text-center">
          <div className="flex w-fit max-w-full flex-col items-center">
            <p className="eyebrow">45 The Green · Over 100 years</p>
            <span aria-hidden className="section-rule !my-2.5 !w-full" />
            <LandingRating />
          </div>
          <h1 className="mt-4 font-display text-[1.95rem] leading-[1.05] tracking-tight text-ink">
            Private dentist
            <br />
            <span className="font-lead italic text-ink">in Banbury</span>
          </h1>
          <p className="mt-3 max-w-[17.5rem] text-[1.02rem] leading-relaxed text-muted">
            Check-ups, cosmetics, implants and same-day emergencies.
            <br />
            New patients welcome!
          </p>
        </div>
      </div>
    </section>
  );
}
