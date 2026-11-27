import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { TreatmentBackLink } from "@/components/TreatmentBackLink";
import { implantContent } from "@/content/services";

export const metadata: Metadata = {
  title: "Dental Implants",
  description:
    "Dental implants in Banbury led by Dr Fady Michel Tadros — including bone grafting and sinus lifts at 45 The Green.",
  alternates: { canonical: "/treatments/implants" },
};

export default function ImplantsPage() {
  return (
    <>
      <PageHero
        eyebrow="Treatments"
        title={implantContent.title}
        description={implantContent.lead}
      />
      <section className="section-pad">
        <div className="container-page">
          <Reveal y={12}>
            <TreatmentBackLink />
          </Reveal>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              {implantContent.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {implantContent.highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-line bg-white/80 px-4 py-3 text-sm font-medium text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Book a consultation
              </Link>
              <Link href="/fees" className="btn btn-ghost">
                Implant fees
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[2rem] border border-line shadow-[var(--shadow)]">
              <Image
                src="/images/practice/treatment-room.jpg"
                alt="Treatment room at 45 The Green"
                width={900}
                height={1100}
                className="h-full min-h-[22rem] w-full object-cover"
              />
            </div>
          </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
