import Link from "next/link";
import { serviceGroups } from "@/content/services";
import { Reveal } from "@/components/Reveal";

export function TreatmentsSection() {
  return (
    <section id="treatments" className="section-pad scroll-mt-32 bg-bg-deep/55">
      <div className="container-page">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Treatments</p>
              <h2 className="mt-3 max-w-xl font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
                Care for every smile stage
              </h2>
              <p className="mt-4 max-w-xl text-lg text-muted">
                From gentle check-ups to implants and cosmetic work — explore
                what we offer.
              </p>
            </div>
            <Link href="/treatments" className="btn btn-primary shrink-0">
              All treatments
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {serviceGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 0.06}>
              <Link
                href={group.href}
                className="group block h-full rounded-[1.6rem] border border-line bg-white/75 p-6 transition hover:-translate-y-1 hover:border-forest/35 hover:bg-white hover:shadow-[var(--shadow)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl tracking-tight text-ink">
                    {group.title}
                  </h3>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-bg-deep text-forest transition group-hover:bg-forest group-hover:text-white">
                    <span aria-hidden className="leading-none" style={{ translate: "1px -1.7px" }}>
                      →
                    </span>
                  </span>
                </div>
                <p className="mt-3 text-muted">{group.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.slice(0, 4).map((item) => (
                    <li
                      key={item.title}
                      className="rounded-full bg-bg px-3 py-1 text-xs font-medium text-forest-deep"
                    >
                      {item.title}
                    </li>
                  ))}
                </ul>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/treatments/implants" className="btn btn-ghost">
              Implants
            </Link>
            <Link href="/treatments/cosmetic" className="btn btn-ghost">
              Cosmetic
            </Link>
            <Link href="/treatments/emergencies" className="btn btn-ghost">
              Emergencies
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
