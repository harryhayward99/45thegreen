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
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 max-w-xl font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
            Ready to book?
          </h2>
          <p className="mt-4 max-w-lg text-lg text-muted">
            Call us or use the contact form — we’ll get back to you as soon as
            we can.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <Reveal>
            <div className="mt-1">
              <HoursToday />
            </div>
            <div className="mt-8 space-y-3 text-base">
              <a
                href={site.phoneHref}
                className="block font-display text-3xl font-bold text-forest hover:text-forest-deep"
              >
                {site.phone}
              </a>
              <a
                href={site.emailHref}
                className="block text-muted hover:text-ink"
              >
                {site.email}
              </a>
              <a
                href={site.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block max-w-sm leading-relaxed text-muted hover:text-ink"
              >
                {site.addressDisplay}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.phoneHref} className="btn btn-primary">
                Call now
              </a>
              <Link href="/contact" className="btn btn-ghost">
                Full contact page
              </Link>
            </div>

            <div className="mt-10">
              <h3 className="font-display text-2xl text-ink">Opening hours</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {hours.map((row) => (
                  <li
                    key={row.day}
                    className="flex items-center justify-between gap-4 border-b border-line/70 pb-2"
                  >
                    <span className="font-medium text-ink">{row.day}</span>
                    <span className="text-muted">
                      {row.note
                        ? row.note
                        : `${formatTime(row.open!)} – ${formatTime(row.close!)}`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ContactForm />
            <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-line">
              <iframe
                title="Map to 45 The Green Dental Practice"
                src={site.mapsEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
