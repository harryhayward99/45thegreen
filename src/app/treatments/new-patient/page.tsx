import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { newPatient } from "@/content/newPatient";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "New Patient Visit",
  description:
    "What to expect at your first visit to 45 The Green in Banbury — £99 consultation, £40 deposit credited after, what to bring, and help for nervous patients.",
  alternates: { canonical: "/treatments/new-patient" },
};

const sections = [
  { id: "steps", label: "What happens" },
  { id: "bring", label: "What to bring" },
  { id: "nervous", label: "Nervous patients" },
  { id: "payment", label: "Fees & payment" },
] as const;

export default function NewPatientPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={newPatient.title}
        description={newPatient.lead}
        backToServices
      />

      <section className="border-b border-line bg-white">
        <div className="container-page flex flex-wrap gap-2 py-4">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="rounded-full border border-line bg-bg-deep/40 px-3.5 py-1.5 text-sm font-semibold text-ink transition hover:border-forest/30 hover:bg-white"
            >
              {section.label}
            </a>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <Reveal>
              <div className="overflow-hidden rounded-[1.75rem] border border-line">
                <Image
                  src="/images/practice/outside.jpg"
                  alt="Reception at 45 The Green Dental Practice"
                  width={1200}
                  height={1500}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-[1.35rem] border border-line bg-white/90 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-forest">
                    Consultation
                  </p>
                  <p className="mt-2 font-display text-3xl text-ink">
                    £{newPatient.fee}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Exam, X-rays & screening
                  </p>
                </div>
                <div className="rounded-[1.35rem] border border-line bg-white/90 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-forest">
                    Deposit
                  </p>
                  <p className="mt-2 font-display text-3xl text-ink">
                    £{newPatient.deposit}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Credited after your visit
                  </p>
                </div>
                <div className="rounded-[1.35rem] border border-line bg-white/90 p-5 sm:col-span-1">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-forest">
                    Time
                  </p>
                  <p className="mt-2 font-display text-2xl leading-tight text-ink">
                    {newPatient.duration}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-primary">
                  Book your first visit
                </Link>
                <a href={site.phoneHref} className="btn btn-ghost">
                  Call {site.phone}
                </a>
              </div>
              <p className="mt-4 text-sm text-muted">{site.noPaymentNotice}</p>
            </Reveal>
          </div>

          <div id="steps" className="mt-16 scroll-mt-32">
            <Reveal>
              <h2 className="font-display text-3xl tracking-tight text-ink">
                What happens
              </h2>
              <ol className="mt-8 space-y-4">
                {newPatient.steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="grid gap-4 rounded-[1.5rem] border border-line bg-white/85 p-5 sm:grid-cols-[4.5rem_1fr] sm:items-start"
                  >
                    <span className="font-display text-3xl font-extrabold text-mint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-xl text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-muted">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <Reveal>
              <div
                id="bring"
                className="h-full scroll-mt-32 rounded-[1.5rem] border border-line bg-bg-deep/35 p-6"
              >
                <h2 className="font-display text-2xl text-ink">What to bring</h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                  {newPatient.bring.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        className="mt-2 h-px w-3.5 shrink-0 bg-forest"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div
                id="nervous"
                className="h-full scroll-mt-32 rounded-[1.5rem] border border-line bg-bg-deep/35 p-6"
              >
                <h2 className="font-display text-2xl text-ink">
                  Nervous patients
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                  {newPatient.nervous.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        className="mt-2 h-px w-3.5 shrink-0 bg-forest"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div
                id="payment"
                className="h-full scroll-mt-32 rounded-[1.5rem] border border-line bg-bg-deep/35 p-6"
              >
                <h2 className="font-display text-2xl text-ink">Fees & payment</h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                  {newPatient.payment.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        className="mt-2 h-px w-3.5 shrink-0 bg-forest"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/fees"
                  className="mt-5 inline-flex text-sm font-semibold text-forest hover:text-forest-deep"
                >
                  Full fee guide
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
