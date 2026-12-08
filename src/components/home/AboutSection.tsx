import Image from "next/image";
import Link from "next/link";
import { whyChooseUs } from "@/content/services";
import { site } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { SectionIntro } from "@/components/SectionIntro";

export function AboutSection() {
  return (
    <section id="about" className="section-pad scroll-mt-32 bg-white">
      <div className="container-page grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <Reveal>
          <SectionIntro
            eyebrow="About"
            title="Private dental care with a personal touch"
            description="At 45 The Green we’re proud to be a fully private dental practice in Banbury, offering high standards of care in a relaxed, friendly setting for the whole family."
            descriptionClassName="mt-5 max-w-xl text-lg leading-relaxed text-muted"
          />
          <div className="mt-8 hidden max-w-xl space-y-3 lg:block">
            <span aria-hidden className="section-dash !mt-0" />
            <p className="eyebrow">Visit the practice</p>
            <p className="text-base leading-relaxed text-muted">
              Looking after your teeth should feel positive — confidence,
              comfort and lasting peace of mind. We welcome new patients,
              returning patients and whole families.
            </p>
            <ul className="space-y-2.5 text-sm leading-relaxed text-muted sm:text-base">
              <li>
                Appointments from 8:30am, with one Saturday a month by
                appointment.
              </li>
              <li>
                Free parking behind the practice via Crouch Street, plus
                disabled parking on Oxford Road.
              </li>
              <li>
                Same-day emergency appointments where we can help — call early
                and we will do our best to see you.
              </li>
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative py-8 lg:py-4">
            <div className="absolute -left-4 top-4 h-24 w-24 rounded-full bg-mint/50 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-line shadow-[var(--shadow)]">
              <Image
                src="/images/practice/front-door-team-hq.webp"
                alt="The team at the front door of 45 The Green Dental Surgery"
                width={1281}
                height={1578}
                quality={92}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="h-[28rem] w-full object-cover object-top sm:h-[32rem] lg:h-[30rem]"
              />
            </div>
            <div className="absolute left-3 top-2 z-10 max-w-[min(16rem,calc(100%-1.5rem))] rotate-[2deg] rounded-3xl border border-line bg-white p-4 shadow-[0_12px_32px_rgba(18,28,22,0.14)] sm:left-4 lg:top-0">
              <p className="font-display text-2xl text-forest">100+ years</p>
              <p className="mt-1 text-sm text-muted">
                Trusted dental care at this Banbury address
              </p>
            </div>
            <a
              href={site.denplanUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-2 right-3 z-10 max-w-[min(15rem,calc(100%-1.5rem))] rotate-[-2deg] rounded-3xl border border-line bg-white p-4 shadow-[0_12px_32px_rgba(18,28,22,0.14)] transition hover:-translate-y-0.5 hover:border-forest/25 sm:right-4 lg:bottom-0"
            >
              <p className="font-display text-2xl text-forest">Denplan</p>
              <p className="mt-1 text-sm text-muted">
                From £15.20 · largest Care provider in Oxfordshire
              </p>
            </a>
          </div>
        </Reveal>
      </div>

      <div className="container-page mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        {whyChooseUs.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.05}>
            <div className="h-full rounded-[1.4rem] border border-line bg-white/70 p-4 shadow-[var(--shadow)] transition hover:-translate-y-1 hover:border-forest/30 hover:bg-white hover:shadow-[0_18px_44px_rgba(22,38,28,0.14)] sm:p-5 lg:p-4">
              <div className="font-display text-2xl text-sage sm:text-3xl lg:text-2xl">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-2 font-display text-lg tracking-tight text-ink sm:mt-3 sm:text-xl lg:mt-2 lg:text-lg">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted sm:mt-2 lg:text-[0.9rem]">
                {item.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.12}>
        <div className="container-page mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/team" className="btn btn-primary">
            Meet the team
          </Link>
          <Link href="/fees" className="btn btn-ghost">
            View fees
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
