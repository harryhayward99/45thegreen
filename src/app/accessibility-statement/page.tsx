import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: `Accessibility statement for ${site.legalName}.`,
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Accessibility Statement"
        description={`Our commitment to making ${site.legalName} usable for as many people as possible.`}
      />
      <section className="section-pad">
        <Reveal>
          <div className="container-page max-w-3xl space-y-6 leading-relaxed text-muted">
            <p>
              {site.legalName}, operated by {site.operator}, aims to provide a
              website that is clear, readable and usable across common devices and
              assistive technologies.
            </p>
            <h2 className="font-display text-2xl text-ink">What we do</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>Use clear headings and meaningful link text</li>
              <li>Maintain colour contrast suitable for reading body content</li>
              <li>Support keyboard navigation for interactive controls</li>
              <li>Provide text alternatives for key images where practical</li>
              <li>
                Offer wheelchair access at the practice and parking information on
                the site
              </li>
            </ul>
            <h2 className="font-display text-2xl text-ink">
              Practice accessibility
            </h2>
            <p>
              The practice has wheelchair access. Free parking is available at the
              rear via Crouch Street, with disabled parking at the front on Oxford
              Road. Chaperones are available on request.
            </p>
            <h2 className="font-display text-2xl text-ink">Feedback</h2>
            <p>
              If you find an accessibility issue or need information in another
              format, please contact us on {site.phone} or {site.email}. We will
              do our best to help.
            </p>
            <p className="text-sm">
              This statement was prepared for the redesigned website and will be
              reviewed as the site develops.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
