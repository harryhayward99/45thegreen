import Image from "next/image";
import Link from "next/link";
import { whyChooseUs } from "@/content/services";
import { site } from "@/content/site";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section id="about" className="section-pad scroll-mt-32 bg-[#f0f3f1]">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <Reveal>
          <div className="flex max-w-xl flex-col">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest">
              On South Bar Street
            </p>
            <h2 className="mt-3 font-display text-[2.35rem] font-semibold leading-[1.05] tracking-tight text-ink sm:text-[2.75rem] lg:text-[3rem]">
              A Banbury practice
              <br />
              <span className="font-lead italic font-normal text-forest-deep">
                people come back to
              </span>
            </h2>
            <p className="mt-5 max-w-md text-[1.05rem] font-medium leading-[1.65] text-muted lg:mt-6">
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
              .
            </p>

            <ul className="mt-7 space-y-3 text-[0.95rem] leading-relaxed text-muted">
              <li className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-forest"
                />
                <span>
                  Open from 8:30am most weekdays, with one Saturday a month by
                  appointment.
                </span>
              </li>
              <li className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-forest"
                />
                <span>
                  Free parking behind the practice via Crouch Street; disabled
                  bays on Oxford Road.
                </span>
              </li>
              <li className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-forest"
                />
                <span>
                  Hurt today? Call early — if we can see you the same day, we
                  will.
                </span>
              </li>
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3">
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

        <Reveal delay={0.08}>
          <div className="mx-auto w-full max-w-[22rem] sm:max-w-[24rem] lg:ml-auto lg:mr-0 lg:max-w-[26rem]">
            <div className="overflow-hidden rounded-xl border border-[#d4d8d5] shadow-[0_24px_60px_rgba(12,28,20,0.1)] md:rounded-2xl">
              <Image
                src="/images/practice/front-door-team-hq.webp"
                alt="The team at the front door of 45 The Green Dental Surgery"
                width={1281}
                height={1578}
                quality={92}
                sizes="(min-width: 1024px) 26rem, 90vw"
                className="aspect-[3/4] h-auto w-full object-cover object-[center_18%]"
              />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="container-page mt-14 border-t border-[#d4d8d5] pt-10 lg:mt-16 lg:pt-12">
        <p className="max-w-lg text-[1.05rem] font-medium leading-[1.65] text-muted">
          Patients often mention the same things: we greet you by name, we don’t
          rush the chair, and we’ll tell you plainly what we recommend — and
          what can wait.
        </p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {whyChooseUs.map((item) => (
            <Reveal key={item.title}>
              <div>
                <h3 className="font-display text-lg tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
