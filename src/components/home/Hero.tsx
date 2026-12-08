"use client";

import Link from "next/link";
import { HeroShell } from "@/components/home/HeroShell";
import { GoogleIcon } from "@/components/icons/GoogleIcon";
import { SectionIntro } from "@/components/SectionIntro";
import { googleReviewsSummary } from "@/content/reviews";
import { site } from "@/content/site";

/** Full-bleed exterior — dental-clear copy */
export function Hero() {
  return (
    <HeroShell
      panelClassName="bg-[radial-gradient(80%_65%_at_85%_-10%,rgba(74,124,103,0.28),transparent_58%),linear-gradient(185deg,#dce8e0_0%,#eaf2ec_40%,#f7faf8_100%)] md:bg-[radial-gradient(75%_60%_at_100%_0%,rgba(74,124,103,0.26),transparent_55%),linear-gradient(170deg,#d8e6dc_0%,var(--bg-deep)_42%,#ffffff_100%)]"
      markClassName="absolute -right-10 -top-5 select-none font-display text-[clamp(7.5rem,36vw,11rem)] font-extrabold leading-none tracking-[-0.09em] text-forest/[0.08] sm:-right-12 sm:-top-6 md:-right-14 md:-top-7 md:text-[clamp(12rem,24vh,18rem)] lg:-right-16 lg:-top-8 lg:text-[clamp(14rem,26vh,20rem)]"
    >
      <div className="w-full max-w-xl">
        {/* Phone stack — tighter hierarchy for the short copy panel */}
        <div className="mx-auto flex w-full max-w-[20rem] flex-col items-center text-center md:hidden">
          <div className="flex w-fit max-w-full flex-col items-center">
            <p className="eyebrow">45 The Green · Over 100 years</p>
            <span aria-hidden className="section-rule !my-2.5 !w-full" />
            <a
              href={googleReviewsSummary.writeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Rated ${googleReviewsSummary.rating} from ${googleReviewsSummary.count} Google reviews`}
              className="inline-flex items-center gap-1.5 text-[0.8rem] text-muted"
            >
              <GoogleIcon className="h-3.5 w-3.5 shrink-0" />
              <span className="font-display font-bold text-ink">
                {googleReviewsSummary.rating}
              </span>
              <span className="tracking-tight text-[#f4b400]" aria-hidden>
                ★★★★★
              </span>
              <span aria-hidden>·</span>
              <span>{googleReviewsSummary.count} Google reviews</span>
            </a>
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

        {/* Medium + large — split panel copy */}
        <div className="hidden md:block">
          <SectionIntro
            as="h1"
            dash="rule"
            eyebrow="45 The Green · Over 100 years"
            title={
              <>
                Private dentist
                <br />
                <span className="font-lead italic text-ink">in Banbury</span>
              </>
            }
            description={
              <>
                Trusted private dental care in Banbury for over 100 years —
                check-ups, cosmetics, implants and same-day emergencies.
                <br />
                New patients welcome!
              </>
            }
            descriptionClassName="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          />
          <div className="mt-8 flex flex-row flex-wrap gap-3">
            <a
              href={site.phoneHref}
              aria-label={`Call ${site.phone}`}
              className="font-ui inline-flex h-11 items-center justify-center rounded-full border border-forest bg-transparent px-5 text-sm font-semibold tracking-wide text-forest"
            >
              {site.phone}
            </a>
            <Link
              href="/contact"
              className="font-ui inline-flex h-11 items-center justify-center rounded-full bg-forest px-5 text-sm font-semibold tracking-wide text-[#f4fff7] hover:bg-forest-deep hover:text-[#f4fff7]"
            >
              Enquire
            </Link>
          </div>
        </div>
      </div>
    </HeroShell>
  );
}
