import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { HoursToday } from "@/components/HoursToday";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { parking, formatTime, hours, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact 45 The Green Dental Practice in Banbury. Call 01295 261566, email bec@45thegreen.com, find free parking via Crouch Street, or send a message.",
  alternates: { canonical: "/contact" },
};

const jumpLinks = [
  { id: "call", label: "Call / email" },
  { id: "form", label: "Enquiry form" },
  { id: "parking", label: "Parking" },
  { id: "hours", label: "Hours" },
  { id: "map", label: "Map" },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Book, ask, or find us"
        description="Call or use the form for routine enquiries."
      />

      <section className="border-b border-line bg-white">
        <div className="container-page flex flex-wrap gap-2 py-4">
          {jumpLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="rounded-full border border-line bg-bg-deep/40 px-3.5 py-1.5 text-sm font-semibold text-ink transition hover:border-forest/30 hover:bg-white"
            >
              {link.label}
            </a>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page space-y-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
            <Reveal className="hidden lg:block">
              <div className="relative h-full min-h-[22rem] overflow-hidden rounded-[1.75rem] border border-line">
                <Image
                  src="/images/practice/outside.jpg"
                  alt="Reception at 45 The Green Dental Practice"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  priority
                />
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div
                id="call"
                className="flex h-full scroll-mt-32 flex-col justify-between rounded-[1.75rem] border border-line bg-forest p-6 text-[#f4fff7] sm:p-8"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d7f0df]">
                    Priority contacts
                  </p>
                  <a
                    href={site.phoneHref}
                    className="mt-4 block font-display text-4xl tracking-tight text-[#f4fff7] transition hover:opacity-90 sm:text-5xl"
                  >
                    {site.phone}
                  </a>
                  <a
                    href={site.emailHref}
                    className="mt-3 block text-lg text-[#e5f6ea] hover:text-white"
                  >
                    {site.email}
                  </a>
                  <a
                    href={site.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 block max-w-sm text-base leading-relaxed text-[#d7f0df] hover:text-white"
                  >
                    {site.addressDisplay}
                  </a>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={site.phoneHref} className="btn btn-light">
                    Call now
                  </a>
                  <a
                    href="#form"
                    className="btn border border-white/25 bg-transparent text-[#f4fff7] hover:bg-white/10"
                  >
                    Enquire online
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <Reveal>
              <div id="form" className="scroll-mt-32">
                <p className="mt-0 max-w-xl text-muted">
                  Tell us what you need. A £{site.bookingDeposit} booking
                  deposit is credited after your visit — no payments taken here.
                </p>
                <div className="mt-6">
                  <ContactForm
                    mode="booking"
                    heading={
                      <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-forest">
                        Request a visit or make an enquiry
                      </h2>
                    }
                  />
                </div>
              </div>
            </Reveal>

            <div className="space-y-6">
              <Reveal delay={0.05}>
                <div
                  id="parking"
                  className="scroll-mt-32 rounded-[1.6rem] border border-line bg-white/90 p-6"
                >
                  <h2 className="font-display text-2xl text-ink">
                    How to find parking
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {parking.directions}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-muted">
                    <li>{parking.free}.</li>
                    <li>{parking.disabled}.</li>
                    <li>{parking.access}.</li>
                  </ul>
                  <a
                    href={site.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex text-sm font-semibold text-forest hover:text-forest-deep"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div
                  id="hours"
                  className="scroll-mt-32 rounded-[1.6rem] border border-line bg-white/90 p-6"
                >
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <h2 className="font-display text-2xl text-ink">
                      Opening hours
                    </h2>
                    <HoursToday />
                  </div>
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
                    Out of hours: registered patients call {site.phone}{" "}
                    (diverted). Call-out £250 + treatment.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal>
            <div id="map" className="scroll-mt-32 overflow-hidden rounded-[1.75rem] border border-line">
              <iframe
                title="Map to 45 The Green Dental Practice"
                src={site.mapsEmbedUrl}
                className="h-80 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal className="lg:hidden">
            <div className="relative min-h-[22rem] overflow-hidden rounded-[1.75rem] border border-line">
              <Image
                src="/images/practice/outside.jpg"
                alt="Reception at 45 The Green Dental Practice"
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
