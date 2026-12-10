import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Reveal } from "@/components/Reveal";

function EntranceImage({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-[16/10] w-full overflow-hidden ${className}`}>
      <Image
        src="/images/practice/entrance-open.jpg"
        alt="Open entrance to 45 The Green Dental Practice on South Bar Street"
        fill
        priority
        quality={100}
        sizes="(min-width: 1280px) 38rem, (min-width: 1024px) 34rem, 100vw"
        className="object-cover object-center"
      />
      {/* Desktop only — no image fades on phone */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 hidden h-[28%] lg:block"
        style={{
          background:
            "linear-gradient(180deg, #f0f3f1 0%, rgba(240,243,241,0.88) 28%, rgba(240,243,241,0.45) 58%, transparent 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[18%] lg:block"
        style={{
          background:
            "linear-gradient(0deg, #f0f3f1 0%, rgba(240,243,241,0.8) 40%, transparent 100%)",
        }}
      />
    </div>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-32 overflow-hidden bg-[#f0f3f1] pt-14 pb-0 sm:pt-16 lg:py-20"
    >
      {/* Whole-section top fade into the offers band above — behind copy */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-28 bg-gradient-to-b from-[#fbfcfa] via-[#fbfcfa]/65 to-transparent sm:h-32 lg:h-36"
      />

      <div className="container-page relative z-10 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,34rem)] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(22rem,38rem)] xl:gap-14">
        <Reveal>
          <div className="flex max-w-xl flex-col">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest">
              On South Bar Street
            </p>
            <h2 className="mt-3 font-display text-[2.2rem] font-semibold leading-[1.05] tracking-tight text-ink sm:text-[2.55rem] lg:text-[2.75rem]">
              A Banbury practice
              <br />
              <span className="font-lead italic font-normal text-forest-deep">
                people come back to
              </span>
            </h2>
            <p className="mt-5 max-w-md text-[1.02rem] font-medium leading-[1.65] text-muted">
              We’ve looked after families at this address for over a hundred
              years. Tim and the team still keep things unhurried — time to
              explain, time to listen, and dentistry that doesn’t feel like a
              production line.
            </p>
            <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted">
              Many patients spread the cost of routine care with{" "}
              <a
                href={site.denplanUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-forest underline decoration-forest/30 underline-offset-4 transition hover:decoration-forest"
              >
                Denplan from £15.20 a month
              </a>
              . Open from 8:30am most weekdays, free parking behind via Crouch
              Street, and same-day help when we can fit you in.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/team" className="btn btn-primary">
                Meet the team
              </Link>
              <Link
                href="/fees"
                className="font-ui inline-flex h-11 items-center justify-center rounded-full border border-forest/35 bg-transparent px-5 text-sm font-semibold tracking-wide text-forest transition hover:border-forest hover:bg-white/60"
              >
                View fees
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="relative hidden w-full lg:block">
          <EntranceImage />
        </Reveal>
      </div>

      {/* Phone: full-bleed photo centred between About copy and Contact */}
      <Reveal delay={0.08} className="relative z-10 mt-10 mb-10 lg:hidden">
        <EntranceImage />
      </Reveal>
    </section>
  );
}
