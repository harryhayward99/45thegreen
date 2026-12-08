import type { Metadata } from "next";
import Link from "next/link";
import { Accordion } from "@/components/Accordion";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "FAQ for 45 The Green Dental Practice in Banbury — new patients, emergencies, Denplan, parking, fees and family dentistry.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: `FAQ | ${site.name}`,
    description:
      "Answers about appointments, emergencies, Denplan, parking and fees at our private Banbury dental practice.",
    url: "/faq",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Answers, without the scroll maze"
        description="Quick answers about first visits, the £40 deposit, emergencies, Denplan, parking and pricing. Full fees live on their own page."
      />
      <section className="section-pad">
        <div className="container-page max-w-3xl">
          <Reveal>
            <Accordion
              items={faqs.map((faq) => ({
                id: faq.question,
                title: faq.question,
                content: <p>{faq.answer}</p>,
              }))}
            />
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-8 text-muted">
              Looking for prices?{" "}
              <Link href="/fees" className="font-semibold text-forest">
                See the fee guide
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
