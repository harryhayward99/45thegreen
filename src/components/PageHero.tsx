import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionIntro } from "@/components/SectionIntro";
import { TreatmentBackLink } from "@/components/TreatmentBackLink";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  /** Show the services back control to the left of the eyebrow */
  backToServices?: boolean;
  leading?: ReactNode;
  /** Large faint background mark; defaults to eyebrow */
  mark?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  backToServices = false,
  leading,
  mark,
}: PageHeroProps) {
  const watermark = mark ?? eyebrow;

  return (
    <section className="relative overflow-hidden border-b border-line bg-[radial-gradient(80%_65%_at_85%_-10%,rgba(74,124,103,0.28),transparent_58%),linear-gradient(185deg,#dce8e0_0%,#eaf2ec_40%,#f7faf8_100%)] pb-10 pt-28 sm:pb-12 sm:pt-32 md:bg-[radial-gradient(75%_60%_at_100%_0%,rgba(74,124,103,0.26),transparent_55%),linear-gradient(170deg,#d8e6dc_0%,var(--bg-deep)_42%,#ffffff_100%)]">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-6 top-16 select-none font-display text-[clamp(5rem,18vw,10rem)] font-extrabold leading-none tracking-[-0.08em] text-forest/[0.08] sm:right-8 sm:top-20"
      >
        {watermark}
      </span>
      <div className="container-page relative">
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
            titleClassName="mt-0 max-w-3xl font-display text-4xl font-normal leading-[1.05] tracking-tight text-ink sm:text-5xl"
            descriptionClassName="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          />
        </Reveal>
      </div>
    </section>
  );
}
