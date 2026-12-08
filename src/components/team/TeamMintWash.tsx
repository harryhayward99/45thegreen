"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { SectionIntro } from "@/components/SectionIntro";
import { TeamBio } from "@/components/team/TeamBio";
import { team, type Dentist } from "@/content/team";

function IndexHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="border-b border-line bg-bg-deep/35 pb-6 pt-28 sm:pb-7 sm:pt-32">
      <div className="container-page">
        <SectionIntro
          as="h1"
          eyebrow={eyebrow}
          title={title}
          description={description}
          titleClassName="mt-0 max-w-3xl font-display text-3xl font-normal leading-[1.05] tracking-tight text-ink sm:text-4xl"
          descriptionClassName="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
        />
      </div>
    </section>
  );
}

function Portrait({
  dentist,
  className,
  sizes,
}: {
  dentist: Dentist;
  className: string;
  sizes: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-bg-deep ${className}`}>
      <Image
        src={dentist.image}
        alt={dentist.name}
        fill
        className="object-cover object-[50%_15%]"
        sizes={sizes}
      />
    </div>
  );
}

function Heading({
  dentist,
  compact = false,
}: {
  dentist: Dentist;
  compact?: boolean;
}) {
  return (
    <>
      <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-forest">
        {dentist.role}
      </p>
      <h2
        className={`mt-1 font-display font-extrabold tracking-tight text-ink ${
          compact
            ? "text-xl leading-tight sm:text-2xl"
            : "text-2xl sm:text-3xl"
        }`}
      >
        {dentist.name}
      </h2>
      <p
        className={`mt-2 font-medium text-muted ${
          compact ? "text-xs leading-snug sm:text-sm" : "text-sm"
        }`}
      >
        {dentist.qualifications}
      </p>
      <p
        className={`mt-1 font-bold text-ink ${
          compact ? "text-xs sm:text-sm" : "text-sm"
        }`}
      >
        GDC {dentist.gdc}
      </p>
    </>
  );
}

const [principal, ...associates] = team;

type TeamMintWashProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  showHero?: boolean;
};

export function TeamMintWash({
  eyebrow = "Our Team",
  title = "Meet the team",
  description = "Experienced clinicians focused on gentle, thorough private care — with GDC registration listed for each dentist.",
  showHero = true,
}: TeamMintWashProps = {}) {
  const reduce = useReducedMotion();
  const fade = {
    initial: reduce ? false : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" as const },
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <>
      {showHero ? (
        <IndexHero
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
      ) : (
        <div className="container-page pt-10 sm:pt-12">
          <SectionIntro
            eyebrow={eyebrow}
            title={title}
            description={description}
            titleClassName="mt-0 max-w-3xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-4xl"
            descriptionClassName="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          />
        </div>
      )}
      <section className="section-pad">
        <div className="container-page space-y-5">
          <motion.article
            className="relative overflow-hidden rounded-[1.75rem] border border-line bg-white/80 p-5 sm:p-7"
            {...fade}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(159,217,176,0.45),transparent_70%)]"
            />
            <div className="relative grid grid-cols-2 items-center gap-x-4 gap-y-5 sm:grid-cols-[13.5rem_1fr] sm:items-start sm:gap-x-8">
              <Portrait
                dentist={principal}
                className="col-start-1 row-start-1 aspect-[3/4] w-full rounded-[1.25rem] sm:row-span-2"
                sizes="(max-width: 639px) 45vw, 216px"
              />
              <div className="col-start-2 row-start-1 min-w-0 self-center sm:self-start">
                <Heading dentist={principal} compact />
              </div>
              <TeamBio
                paragraphs={principal.bio}
                previewCount={2}
                className="col-span-2 col-start-1 row-start-2 sm:col-span-1 sm:col-start-2"
              />
            </div>
          </motion.article>

          <div className="grid gap-4 md:grid-cols-2 md:items-stretch lg:grid-cols-3">
            {associates.map((dentist, i) => (
              <motion.article
                key={dentist.id}
                className="relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-[#eef6f0] p-4"
                {...fade}
                transition={{ ...fade.transition, delay: 0.06 + i * 0.04 }}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(159,217,176,0.4),transparent_70%)]"
                />
                <div className="relative grid h-full grid-cols-2 items-center gap-x-3 gap-y-4 md:flex md:flex-col md:items-stretch">
                  <Portrait
                    dentist={dentist}
                    className="col-start-1 row-start-1 aspect-[3/4] w-full rounded-[1.15rem] md:w-full"
                    sizes="(max-width: 767px) 45vw, 30vw"
                  />
                  <div className="col-start-2 row-start-1 min-w-0 self-center md:mt-4 md:self-stretch">
                    <Heading dentist={dentist} compact />
                  </div>
                  <TeamBio
                    paragraphs={dentist.bio}
                    previewCount={1}
                    className="col-span-2 col-start-1 row-start-2 md:col-span-1 md:mt-0"
                  />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
