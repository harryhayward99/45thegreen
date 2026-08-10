import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { HoursToday } from "@/components/HoursToday";
import { Reveal } from "@/components/Reveal";
import { formatTime, hours, site } from "@/content/site";

export function ContactSection() {
  return (
    <section id="contact" className="section-pad scroll-mt-32 pb-24">
      <div className="container-page">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">Contact</p>
            <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
              Ready to book?
            </h2>
            <p className="mt-4 text-lg text-muted">
              Call the practice, or send a message with the contact form.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-16">
          <Reveal className="h-full">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-forest">
                Get in touch
              </h3>
              <a
                href={site.phoneHref}
                className="mt-4 block font-display text-3xl font-extrabold tracking-tight text-ink transition hover:text-forest sm:text-4xl"
              >
                {site.phone}
              </a>
              <a
                href={site.emailHref}
                className="mt-3 block text-base font-medium text-muted transition hover:text-ink"
              >
                {site.email}
              </a>
              <a
                href={site.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block max-w-sm text-base leading-relaxed text-muted transition hover:text-ink"
              >
                {site.address.line1}
                <br />
                {site.address.line2}
                <br />
                {site.address.city}, {site.address.postcode}
              </a>
              <a
                href={site.phoneHref}
                className="btn btn-primary mt-8"
              >
                Call now
              </a>
            </div>

            <div className="mt-12 border-t border-line pt-10">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-forest">
                  Opening hours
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
            </div>
          </Reveal>

          <Reveal delay={0.08} className="flex h-full min-h-[28rem] flex-col lg:min-h-0">
            <ContactForm
              className="h-full"
              heading={
                <>
                  <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-forest">
                    Contact form
                  </h3>
                  <Link
                    href="/contact"
                    className="text-sm font-semibold text-muted transition hover:text-forest"
                  >
                    Full contact page
                  </Link>
                </>
              }
            />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-forest">
                Find us
              </h3>
              <a
                href={site.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-muted transition hover:text-forest"
              >
                Open in Google Maps
              </a>
            </div>
            <div className="mt-4 overflow-hidden rounded-[1.5rem] border border-line">
              <iframe
                title="Map to 45 The Green Dental Practice"
                src={site.mapsEmbedUrl}
                className="h-64 w-full border-0 sm:h-72"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
