import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { HoursToday } from "@/components/HoursToday";
import { Reveal } from "@/components/Reveal";
import { formatTime, hours, site } from "@/content/site";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-32 bg-[#f0f3f1] pt-0 pb-[clamp(2.75rem,5vw,4.5rem)] lg:py-[clamp(2.75rem,5vw,4.5rem)]"
    >
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal>
            <div>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest">
                Say hello
              </p>
              <h2 className="mt-3 font-display text-[2.1rem] font-semibold leading-[1.08] tracking-tight text-ink sm:text-[2.45rem]">
                Call the desk,
                <br />
                or leave a note
              </h2>
              <p className="mt-4 max-w-md text-[1.02rem] font-medium leading-[1.65] text-muted">
                Bec and the team answer the phone during opening hours. Prefer
                to write? Use the form — a £{site.bookingDeposit} booking
                deposit is credited after your visit; nothing is taken online.
              </p>
              <p className="mt-5 text-[1.05rem] font-semibold text-ink">
                <a href={site.phoneHref} className="transition hover:text-forest">
                  {site.phone}
                </a>
              </p>
              <Link
                href="/contact"
                className="mt-3 inline-block text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 transition hover:decoration-forest"
              >
                Full contact page & map
              </Link>

              <div className="mt-10">
                <ContactForm
                  mode="booking"
                  heading={
                    <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest">
                      Request a visit
                    </h3>
                  }
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <aside className="rounded-xl border border-[#d4d8d5] bg-[#fbfcfa] p-6 sm:p-8 md:rounded-2xl lg:sticky lg:top-28">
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
                    className="flex items-baseline justify-between gap-6 border-b border-[#d4d8d5]/80 py-2.5 text-sm"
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
              <a href={site.phoneHref} className="btn btn-primary mt-7 w-full">
                Call {site.phone}
              </a>
              <a
                href={site.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 block text-sm leading-relaxed text-muted transition hover:text-ink"
              >
                {site.address.line1}, {site.address.line2}
                <br />
                {site.address.city}, {site.address.postcode}
              </a>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Parking behind via Crouch Street. We’re on South Bar Street —
                look for the green door on The Green.
              </p>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
