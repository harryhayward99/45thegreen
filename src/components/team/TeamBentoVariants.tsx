"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { team, type Dentist } from "@/content/team";

function IndexHero() {
  return (
    <section className="border-b border-line bg-bg-deep/35 pb-6 pt-24 sm:pb-7 sm:pt-[5.5rem]">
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

function useFade() {
  const reduce = useReducedMotion();
  return {
    initial: reduce ? false : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  };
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

function Bio({ dentist, className = "" }: { dentist: Dentist; className?: string }) {
  return (
    <div className={`space-y-3 text-sm leading-relaxed text-muted sm:text-[0.95rem] ${className}`}>
      {dentist.bio.map((p) => (
        <p key={p.slice(0, 48)}>{p}</p>
      ))}
    </div>
  );
}

const [principal, ...associates] = team;

/** A — Classic bento: Tim featured, three associates below with full text */
export function TeamBentoA() {
  const fade = useFade();
  return (
    <>
      <IndexHero />
      <section className="section-pad">
        <div className="container-page space-y-4">
          <motion.article
            className="flex flex-col gap-5 rounded-[1.6rem] border border-line bg-white/80 p-4 sm:flex-row sm:gap-7 sm:p-6"
            {...fade}
          >
            <Portrait
              dentist={principal}
              className="aspect-[3/4] w-full max-w-[12rem] shrink-0 rounded-[1.25rem] sm:max-w-[14rem]"
              sizes="224px"
            />
            <div className="min-w-0 self-center">
              <Heading dentist={principal} />
              <Bio dentist={principal} className="mt-4 max-w-2xl" />
            </div>
          </motion.article>

          <div className="grid gap-4 lg:grid-cols-3">
            {associates.map((dentist, i) => (
              <motion.article
                key={dentist.id}
                className="rounded-[1.5rem] border border-line bg-[#f4faf6] p-4"
                {...fade}
                transition={{ ...fade.transition, delay: 0.05 + i * 0.04 }}
              >
                <Portrait
                  dentist={dentist}
                  className="aspect-[3/4] w-full max-w-[10rem] rounded-[1.1rem]"
                  sizes="160px"
                />
                <div className="mt-4">
                  <Heading dentist={dentist} />
                  <Bio dentist={dentist} className="mt-3" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** B — Stacked associates: Tim featured, then each associate as a slim row */
export function TeamBentoB() {
  const fade = useFade();
  return (
    <>
      <IndexHero />
      <section className="section-pad">
        <div className="container-page space-y-4">
          <motion.article
            className="flex flex-col gap-5 rounded-[1.6rem] border border-line bg-[#e8f3eb] p-4 sm:flex-row sm:gap-7 sm:p-6"
            {...fade}
          >
            <Portrait
              dentist={principal}
              className="aspect-[3/4] w-full max-w-[12rem] shrink-0 rounded-[1.25rem] sm:max-w-[14rem]"
              sizes="224px"
            />
            <div className="min-w-0">
              <Heading dentist={principal} />
              <Bio dentist={principal} className="mt-4" />
            </div>
          </motion.article>

          {associates.map((dentist, i) => (
            <motion.article
              key={dentist.id}
              className="flex flex-col gap-4 rounded-[1.4rem] border border-line bg-white/80 p-4 sm:flex-row sm:gap-5 sm:p-5"
              {...fade}
              transition={{ ...fade.transition, delay: 0.05 + i * 0.04 }}
            >
              <Portrait
                dentist={dentist}
                className="aspect-[3/4] w-28 shrink-0 rounded-2xl sm:w-32"
                sizes="128px"
              />
              <div className="min-w-0">
                <Heading dentist={dentist} />
                <Bio dentist={dentist} className="mt-3" />
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}

/** C — Split board: Tim left column, associates stacked right */
export function TeamBentoC() {
  const fade = useFade();
  return (
    <>
      <IndexHero />
      <section className="section-pad">
        <div className="container-page grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.article
            className="rounded-[1.6rem] border border-line bg-white/80 p-5 lg:sticky lg:top-28 lg:self-start"
            {...fade}
          >
            <Portrait
              dentist={principal}
              className="aspect-[3/4] w-full max-w-[14rem] rounded-[1.25rem]"
              sizes="224px"
            />
            <div className="mt-5">
              <Heading dentist={principal} />
              <Bio dentist={principal} className="mt-4" />
            </div>
          </motion.article>

          <div className="space-y-4">
            {associates.map((dentist, i) => (
              <motion.article
                key={dentist.id}
                className="flex flex-col gap-4 rounded-[1.4rem] border border-line bg-[#f4faf6] p-4 sm:flex-row sm:p-5"
                {...fade}
                transition={{ ...fade.transition, delay: 0.05 + i * 0.04 }}
              >
                <Portrait
                  dentist={dentist}
                  className="aspect-[3/4] w-28 shrink-0 rounded-2xl sm:w-32"
                  sizes="128px"
                />
                <div className="min-w-0">
                  <Heading dentist={dentist} />
                  <Bio dentist={dentist} className="mt-3" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** D — Soft wash: Tim banner + associate duo/trio with mint halo */
export function TeamBentoD() {
  const fade = useFade();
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
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-forest">
                  Principal
                </p>
                <Heading dentist={principal} />
                <Bio dentist={principal} className="mt-4" />
              </div>
            </div>
          </motion.article>

          <div className="grid gap-4 md:grid-cols-3">
            {associates.map((dentist, i) => (
              <motion.article
                key={dentist.id}
                className="relative overflow-hidden rounded-[1.5rem] border border-line bg-[#eef6f0] p-4"
                {...fade}
                transition={{ ...fade.transition, delay: 0.06 + i * 0.04 }}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(159,217,176,0.4),transparent_70%)]"
                />
                <div className="relative flex flex-col gap-4">
                  <Portrait
                    dentist={dentist}
                    className="aspect-[3/4] w-28 rounded-2xl"
                    sizes="112px"
                  />
                  <div>
                    <Heading dentist={dentist} />
                    <Bio dentist={dentist} className="mt-3" />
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

/** E — Editorial band: Tim wide, associates as text-forward panels with small portrait */
export function TeamBentoE() {
  const fade = useFade();
  return (
    <>
      <IndexHero />
      <section className="section-pad">
        <div className="container-page space-y-4">
          <motion.article
            className="grid gap-5 rounded-[1.6rem] border border-line bg-white/85 p-5 md:grid-cols-[14rem_1fr] md:gap-8 md:p-7"
            {...fade}
          >
            <Portrait
              dentist={principal}
              className="aspect-[3/4] w-full rounded-[1.25rem]"
              sizes="224px"
            />
            <div>
              <Heading dentist={principal} />
              <Bio dentist={principal} className="mt-4" />
            </div>
          </motion.article>

          <div className="grid gap-4">
            {associates.map((dentist, i) => (
              <motion.article
                key={dentist.id}
                className={`grid gap-4 rounded-[1.4rem] border border-line p-4 sm:grid-cols-[7.5rem_1fr] sm:gap-6 sm:p-5 ${
                  i % 2 === 0 ? "bg-[#f4faf6]" : "bg-white/80"
                }`}
                {...fade}
                transition={{ ...fade.transition, delay: 0.05 + i * 0.04 }}
              >
                <Portrait
                  dentist={dentist}
                  className="aspect-[3/4] w-28 rounded-2xl sm:w-full"
                  sizes="120px"
                />
                <div className="min-w-0">
                  <Heading dentist={dentist} />
                  <Bio dentist={dentist} className="mt-3" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
