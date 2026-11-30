import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${site.legalName}, operated by ${site.operator}.`,
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${site.legalName} (${site.operator}) handles personal information.`}
      />
      <section className="section-pad">
        <Reveal>
          <div className="container-page prose-custom max-w-3xl space-y-6 text-muted leading-relaxed">
            <p>
              This privacy notice explains how we collect, use and look after
              personal information when you contact us, book appointments, or
              receive dental care at {site.legalName}.
            </p>
            <h2 className="font-display text-2xl text-ink">Who we are</h2>
            <p>
              The practice is operated by {site.operator}. You can contact us at{" "}
              {site.addressDisplay}, by telephone on {site.phone}, or by email
              at {site.email}.
            </p>
            <h2 className="font-display text-2xl text-ink">
              Information we collect
            </h2>
            <p>
              We may collect identity and contact details, appointment
              information, medical and dental history relevant to your care, and
              any messages you send through our website contact form. This website
              does not collect card numbers, bank details, or payments.
            </p>
            <h2 className="font-display text-2xl text-ink">
              How we use information
            </h2>
            <p>
              We use personal information to provide dental care, manage
              appointments, respond to enquiries, meet legal and regulatory
              requirements, and keep accurate clinical records.
            </p>
            <h2 className="font-display text-2xl text-ink">Sharing</h2>
            <p>
              We only share information where necessary for your care, with your
              consent, or where required by law — for example with laboratories,
              specialists, insurers/Denplan, or regulators. We do not sell
              personal data.
            </p>
            <h2 className="font-display text-2xl text-ink">Retention</h2>
            <p>
              Clinical records are retained in line with dental and legal
              retention guidance. Enquiry messages are kept only as long as needed
              to respond and manage follow-up.
            </p>
            <h2 className="font-display text-2xl text-ink">Your rights</h2>
            <p>
              You may ask for access to your personal information, corrections,
              or other rights available under UK data protection law. To make a
              request, contact us using the details above.
            </p>
            <h2 className="font-display text-2xl text-ink">Updates</h2>
            <p>
              We may update this notice from time to time. The latest version will
              always be available on this page.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
