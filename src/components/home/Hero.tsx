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
    <HeroShell>
      <div className="w-full max-w-xl">
        {/* Phone stack — tighter hierarchy for the short copy panel */}
        <div className="mx-auto flex w-full max-w-[20rem] flex-col items-center text-center md:hidden">
          <SectionIntro
            as="h1"
            dash="rule"
            className="flex w-full flex-col items-center [&_.section-rule]:my-2.5 [&_.w-fit]:mx-auto"
            eyebrow="45 The Green · Over 100 years"
            title={
              <>
                Private dentist
                <br />
                in Banbury
              </>
            }
            titleClassName="mt-0 font-display text-[2.05rem] leading-[1.05] tracking-tight text-ink"
            description={
              <>
                Check-ups, cosmetics, implants and same-day emergencies.
                <br />
                New patients welcome!
              </>
            }
            descriptionClassName="mt-3 max-w-[17.5rem] text-[0.92rem] leading-relaxed text-muted"
          />
          <a
            href={googleReviewsSummary.writeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Rated ${googleReviewsSummary.rating} from ${googleReviewsSummary.count} Google reviews`}
            className="mt-4 inline-flex items-center gap-1.5 text-[0.8rem] text-muted"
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
                in Banbury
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
