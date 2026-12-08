import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionIntro } from "@/components/SectionIntro";
import { TreatmentBackLink } from "@/components/TreatmentBackLink";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  /** Show the services back control to the left of the eyebrow */
  backToServices?: boolean;
  leading?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  backToServices = false,
  leading,
}: PageHeroProps) {
  return (
    <section className="border-b border-line bg-bg-deep/35 pb-6 pt-28 sm:pb-7 sm:pt-32">
      <div className="container-page">
        <Reveal y={16}>
          <SectionIntro
            as="h1"
            eyebrow={eyebrow}
            title={title}
            description={description}
            leading={
              leading ??
              (backToServices ? <TreatmentBackLink variant="hero" /> : undefined)
            }
            titleClassName="mt-0 max-w-3xl font-display text-3xl font-normal leading-[1.05] tracking-tight text-ink sm:text-4xl"
            descriptionClassName="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          />
        </Reveal>
      </div>
    </section>
  );
}
