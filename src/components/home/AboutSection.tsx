import Image from "next/image";
import Link from "next/link";
import { whyChooseUs } from "@/content/services";
import { site } from "@/content/site";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section id="about" className="section-pad scroll-mt-32 bg-white">
      <div className="container-page grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 className="mt-3 max-w-xl font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
            Private dental care with a personal touch
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            45 The Green is a fully private practice in Banbury. We offer
            relaxed, friendly dentistry for the whole family — focused on
            comfort, prevention and confidence in your smile.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative py-8">
            <div className="absolute -left-4 top-4 h-24 w-24 rounded-full bg-mint/50 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-line shadow-[var(--shadow)]">
              <Image
                src="/images/practice/front-door-team.png"
                alt="The team at the front door of 45 The Green Dental Surgery"
                width={900}
                height={1100}
                className="h-[28rem] w-full object-cover object-top sm:h-[34rem]"
              />
            </div>
            <div className="absolute left-3 top-2 z-10 max-w-[min(16rem,calc(100%-1.5rem))] rotate-[2deg] rounded-3xl border border-line bg-bg-deep/80 p-4 shadow-[var(--shadow)] backdrop-blur-md sm:left-4">
              <p className="font-display text-2xl text-ink">100+ years</p>
              <p className="mt-1 text-sm text-muted">
                Trusted dental care at this Banbury address
              </p>
            </div>
            <a
              href={site.denplanUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-2 right-3 z-10 max-w-[min(15rem,calc(100%-1.5rem))] rotate-[-2deg] rounded-3xl border border-line bg-bg-deep/80 p-4 shadow-[var(--shadow)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-forest/25 sm:right-4"
            >
              <p className="font-display text-2xl text-ink">Denplan</p>
              <p className="mt-1 text-sm text-muted">
                Plans start from £15.20 per month
              </p>
            </a>
          </div>
        </Reveal>
      </div>

      <div className="container-page mt-16 grid grid-cols-2 gap-3 sm:gap-4">
        {whyChooseUs.map((item, index) => {
          const last = index === whyChooseUs.length - 1;
          return (
            <Reveal
              key={item.title}
              delay={index * 0.05}
              className={
                last
                  ? "col-span-2 mx-auto w-full max-w-[calc(50%-0.375rem)] sm:max-w-[calc(50%-0.5rem)]"
                  : undefined
              }
            >
              <div className="h-full rounded-[1.4rem] border border-line bg-white/70 p-4 shadow-[var(--shadow)] transition hover:-translate-y-1 hover:border-forest/30 hover:bg-white hover:shadow-[0_18px_44px_rgba(22,38,28,0.14)] sm:p-5">
                <div className="font-display text-2xl text-sage sm:text-3xl">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-2 font-display text-lg tracking-tight text-ink sm:mt-3 sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted sm:mt-2">
                  {item.body}
                </p>
              </div>
            </Reveal>
          );
        })}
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
