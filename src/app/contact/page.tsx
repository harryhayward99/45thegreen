import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { HoursToday } from "@/components/HoursToday";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { parking, formatTime, hours, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact 45 The Green Dental Practice in Banbury. Call 01295 261566, email bec@45thegreen.com, or send a message via the contact form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We’re here when you need us"
        description="Ready to book or have a question? Call, email, or use the contact form below."
      />
      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <HoursToday />
            <div className="mt-6 space-y-3">
              <a
                href={site.phoneHref}
                className="block font-display text-3xl text-forest hover:text-forest-deep"
              >
                {site.phone}
              </a>
              <a
                href={site.emailHref}
                className="block text-lg text-muted hover:text-ink"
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
            <div className="mt-8 space-y-2 text-sm text-muted">
              <p>{parking.free}.</p>
              <p>{parking.disabled}.</p>
              <p>{parking.access}.</p>
              <p>
                The practice arranges a £{site.bookingDeposit} deposit when they
                confirm a booking, and credits it after your appointment.{" "}
                {site.noPaymentNotice}
              </p>
            </div>
            <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-line">
              <iframe
                title="Map to 45 The Green Dental Practice"
                src={site.mapsEmbedUrl}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="mt-8 rounded-[1.5rem] border border-line bg-white/80 p-5">
              <h2 className="font-display text-2xl text-ink">Opening hours</h2>
              <ul className="mt-4 space-y-2 text-sm">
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
              <p className="mt-4 text-sm text-muted">
                Out of hours: registered patients call {site.phone} (diverted).
                Call-out £250 + treatment.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mb-4 font-display text-3xl text-ink">
              Contact Form
            </h2>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
