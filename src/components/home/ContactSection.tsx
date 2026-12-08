import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { HoursToday } from "@/components/HoursToday";
import { Reveal } from "@/components/Reveal";
import { SectionIntro } from "@/components/SectionIntro";
import { formatTime, hours, site } from "@/content/site";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-32 overflow-x-clip bg-bg-deep/50 pt-[clamp(2.75rem,5vw,4.5rem)]"
    >
      <div className="container-page pb-[clamp(2.75rem,5vw,4.5rem)] lg:pb-0">
        <Reveal>
          <SectionIntro
            className="max-w-2xl"
            eyebrow="Schedule"
            title="Call or send an enquiry"
            titleClassName="mt-0 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl"
            description={`Phone us or use the form below. A £${site.bookingDeposit} booking deposit is credited after your visit — no payments taken here.`}
            descriptionClassName="mt-4 text-lg text-muted"
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-stretch lg:gap-12">
          <Reveal className="h-full lg:pb-[clamp(2.75rem,5vw,4.5rem)]">
            <ContactForm
              mode="booking"
              className="h-full"
              heading={
                <>
                  <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-forest">
                    Request a visit or make an enquiry
                  </h3>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-forest underline decoration-forest/35 underline-offset-4 transition hover:decoration-forest"
                  >
                    Full contact page
                  </Link>
                </>
              }
            />
          </Reveal>

          <Reveal delay={0.08} className="flex h-full flex-col">
            <div className="relative flex h-full min-h-[28rem] flex-col lg:min-h-[32rem]">
              <div className="relative mx-auto w-[min(100%,22rem)] flex-1 lg:absolute lg:-left-6 lg:right-auto lg:top-0 lg:bottom-0 lg:mx-0 lg:w-[min(100%,24rem)] lg:max-w-none">
                <div className="relative mx-auto aspect-[3/4] w-full max-w-[18rem] overflow-visible rounded-t-[1.75rem] lg:mx-0 lg:h-full lg:max-w-none lg:rounded-none">
                  <Image
                    src="/images/team/tim-cutout.png"
                    alt="Tim Sunderland, Principal Dentist at 45 The Green"
                    fill
                    className="object-contain object-bottom [filter:drop-shadow(0_10px_14px_rgba(18,28,22,0.16))_drop-shadow(0_22px_36px_rgba(18,28,22,0.1))_drop-shadow(0_36px_56px_rgba(18,28,22,0.05))]"
                    sizes="(min-width: 1024px) 28vw, 70vw"
                    priority={false}
                  />
                </div>
              </div>

              <aside className="relative z-10 mt-[-2.5rem] rounded-[1.5rem] border border-line bg-white/95 p-6 shadow-[var(--shadow)] backdrop-blur-sm sm:p-7 lg:mb-[clamp(2.75rem,5vw,4.5rem)] lg:mt-auto lg:ml-auto lg:w-[min(100%,19.5rem)]">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <h3 className="font-display text-2xl tracking-tight text-ink">
                    Opening times
                  </h3>
                  <HoursToday />
                </div>
                <ul className="mt-5 space-y-0">
                  {hours.map((row) => (
                    <li
                      key={row.day}
                      className="flex items-baseline justify-between gap-6 border-b border-line/60 py-2.5 text-sm"
                    >
                      <span className="font-semibold text-ink">{row.day}</span>
                      <span className="text-right text-muted">
                        {row.note
                          ? row.note
                          : `${formatTime(row.open!)} – ${formatTime(row.close!)}`}
                      </span>
                    </li>
                  ))}
                </ul>
                <a href={site.phoneHref} className="btn btn-primary mt-6 w-full">
                  Call {site.phone}
                </a>
                <a
                  href={site.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block text-sm leading-relaxed text-muted transition hover:text-ink"
                >
                  {site.address.line1}, {site.address.line2}
                  <br />
                  {site.address.city}, {site.address.postcode}
                </a>
              </aside>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
