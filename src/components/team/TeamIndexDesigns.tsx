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
  className = "",
  sizes,
}: {
  dentist: Dentist;
  className?: string;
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

function Meta({ dentist, compact = false }: { dentist: Dentist; compact?: boolean }) {
  return (
    <>
      <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-forest">
        {dentist.role}
      </p>
      <h2
        className={`mt-1 font-display font-extrabold tracking-tight text-ink ${
          compact ? "text-xl" : "text-2xl"
        }`}
      >
        {dentist.name}
      </h2>
      <p className="mt-1 text-xs text-muted">{dentist.qualifications}</p>
      <p className="mt-0.5 text-xs font-bold text-ink">GDC {dentist.gdc}</p>
    </>
  );
}

/** 1 — Compact 2×2 portrait grid */
export function TeamDesignGrid() {
  const fade = useFade();
  return (
    <>
      <IndexHero />
      <section className="section-pad">
        <div className="container-page grid gap-5 sm:grid-cols-2">
          {team.map((dentist, i) => (
            <motion.article
              key={dentist.id}
              className="flex gap-4 rounded-[1.4rem] border border-line bg-white/70 p-3 transition hover:bg-white"
              {...fade}
              transition={{ ...fade.transition, delay: i * 0.04 }}
            >
              <Portrait
                dentist={dentist}
                className="h-36 w-28 shrink-0 rounded-[1.1rem] sm:h-40 sm:w-32"
                sizes="128px"
              />
              <div className="min-w-0 py-1 pr-1">
                <Meta dentist={dentist} compact />
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                  {dentist.bio[0]}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}

/** 2 — Horizontal rows, small portrait left */
export function TeamDesignRows() {
  const fade = useFade();
  return (
    <>
      <IndexHero />
      <section className="section-pad">
        <div className="container-page divide-y divide-line border-y border-line">
          {team.map((dentist, i) => (
            <motion.article
              key={dentist.id}
              className="grid gap-4 py-5 sm:grid-cols-[7.5rem_1fr] sm:items-start sm:gap-6"
              {...fade}
              transition={{ ...fade.transition, delay: i * 0.04 }}
            >
              <Portrait
                dentist={dentist}
                className="mx-auto aspect-[3/4] w-28 rounded-2xl sm:mx-0 sm:w-full"
                sizes="120px"
              />
              <div>
                <Meta dentist={dentist} />
                <div className="mt-3 max-w-2xl space-y-2 text-sm leading-relaxed text-muted">
                  {dentist.bio.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}

/** 3 — Numbered strip with mint index */
export function TeamDesignNumbered() {
  const fade = useFade();
  return (
    <>
      <IndexHero />
      <section className="section-pad">
        <div className="container-page space-y-3">
          {team.map((dentist, i) => (
            <motion.article
              key={dentist.id}
              className="group flex items-start gap-4 rounded-[1.35rem] bg-[#e8f3eb]/80 px-3 py-3 transition hover:bg-white sm:gap-5 sm:px-4"
              {...fade}
              transition={{ ...fade.transition, delay: i * 0.04 }}
            >
              <span className="font-display text-2xl font-extrabold text-mint transition group-hover:text-forest sm:text-3xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Portrait
                dentist={dentist}
                className="h-28 w-24 shrink-0 rounded-2xl sm:h-32"
                sizes="96px"
              />
              <div className="min-w-0 flex-1 pt-0.5">
                <Meta dentist={dentist} compact />
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {dentist.bio[0]}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}

/** 4 — Bento: principal large, associates compact */
export function TeamDesignBento() {
  const fade = useFade();
  const [principal, ...associates] = team;
  return (
    <>
      <IndexHero />
      <section className="section-pad">
        <div className="container-page grid gap-4 md:grid-cols-6">
          <motion.article
            className="flex flex-col gap-4 rounded-[1.6rem] border border-line bg-white/75 p-4 sm:flex-row md:col-span-6"
            {...fade}
          >
            <Portrait
              dentist={principal}
              className="aspect-[3/4] w-full max-w-[11rem] shrink-0 rounded-[1.25rem] sm:max-w-[13rem]"
              sizes="208px"
            />
            <div className="min-w-0 self-center">
              <Meta dentist={principal} />
              <div className="mt-3 max-w-2xl space-y-2 text-sm leading-relaxed text-muted">
                {principal.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </motion.article>

          {associates.map((dentist, i) => (
            <motion.article
              key={dentist.id}
              className="rounded-[1.5rem] border border-line bg-[#f4faf6] p-3 md:col-span-2"
              {...fade}
              transition={{ ...fade.transition, delay: 0.06 + i * 0.04 }}
            >
              <Portrait
                dentist={dentist}
                className="aspect-[3/4] w-full rounded-[1.1rem]"
                sizes="(max-width: 768px) 90vw, 30vw"
              />
              <div className="mt-3 px-1 pb-1">
                <Meta dentist={dentist} compact />
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted">
                  {dentist.bio[0]}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}

/** 5 — Overlay tiles: portrait with details on hover / always below on mobile */
export function TeamDesignTiles() {
  const fade = useFade();
  return (
    <>
      <IndexHero />
      <section className="section-pad">
        <div className="container-page grid grid-cols-2 gap-3 lg:grid-cols-4">
          {team.map((dentist, i) => (
            <motion.article
              key={dentist.id}
              className="group relative overflow-hidden rounded-[1.4rem] bg-bg-deep"
              {...fade}
              transition={{ ...fade.transition, delay: i * 0.05 }}
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={dentist.image}
                  alt={dentist.name}
                  fill
                  className="object-cover object-[50%_15%] transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(12,34,24,0.88))] p-3 pt-12 text-white">
                  <p className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-mint">
                    {dentist.role}
                  </p>
                  <h2 className="mt-1 font-display text-lg font-extrabold leading-tight tracking-tight sm:text-xl">
                    {dentist.name}
                  </h2>
                  <p className="mt-1 text-[0.7rem] text-white/75">
                    GDC {dentist.gdc}
                  </p>
                  <p className="mt-2 hidden text-xs leading-relaxed text-white/80 sm:line-clamp-3 sm:block">
                    {dentist.bio[0]}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}
