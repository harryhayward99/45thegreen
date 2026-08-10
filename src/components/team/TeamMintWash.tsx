"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { TeamBio } from "@/components/team/TeamBio";
import { team, type Dentist } from "@/content/team";

function IndexHero() {
  return (
    <section className="border-b border-line bg-bg-deep/35 pb-6 pt-28 sm:pb-7 sm:pt-32">
      <div className="container-page">
        <p className="eyebrow">Team</p>
        <h1 className="mt-2 max-w-3xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-4xl">
          Our dentists
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Experienced clinicians focused on gentle, thorough private care — with
          GDC registration listed for each dentist.
        </p>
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

function Heading({ dentist }: { dentist: Dentist }) {
  return (
    <>
      <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-forest">
        {dentist.role}
      </p>
      <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
        {dentist.name}
      </h2>
      <p className="mt-2 text-sm font-medium text-muted">
        {dentist.qualifications}
      </p>
      <p className="mt-1 text-sm font-bold text-ink">GDC {dentist.gdc}</p>
    </>
  );
}

const [principal, ...associates] = team;

export function TeamMintWash() {
  const reduce = useReducedMotion();
  const fade = {
    initial: reduce ? false : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" as const },
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <>
      <IndexHero />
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
            <div className="relative flex flex-col gap-5 sm:flex-row sm:gap-8">
              <Portrait
                dentist={principal}
                className="aspect-[3/4] w-full max-w-[12rem] shrink-0 rounded-[1.25rem] sm:max-w-[13.5rem]"
                sizes="216px"
              />
              <div className="min-w-0 self-center">
                <Heading dentist={principal} />
                <TeamBio
                  paragraphs={principal.bio}
                  previewCount={2}
                  className="mt-4"
                />
              </div>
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
                <div className="relative flex h-full flex-col">
                  <Portrait
                    dentist={dentist}
                    className="aspect-[3/4] w-full rounded-[1.15rem]"
                    sizes="(max-width: 768px) 90vw, 30vw"
                  />
                  <div className="relative mt-4 flex flex-1 flex-col">
                    <Heading dentist={dentist} />
                    <TeamBio
                      paragraphs={dentist.bio}
                      previewCount={1}
                      className="mt-3"
                    />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
