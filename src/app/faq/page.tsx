import type { Metadata } from "next";
import Link from "next/link";
import { Accordion } from "@/components/Accordion";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { faqs } from "@/content/faqs";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about appointments, emergencies, Denplan, parking and fees at 45 The Green Banbury.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Answers, without the scroll maze"
        description="Quick answers about new patients, emergencies, Denplan, parking and pricing. Full fees live on their own page."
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
