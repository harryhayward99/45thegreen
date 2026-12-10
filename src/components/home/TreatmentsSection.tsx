import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

const pathways = [
  {
    title: "Everyday care",
    body: "Checks, gum care, children’s dentistry and gentle help if you’re nervous — the quiet work that keeps a smile comfortable.",
    href: "/treatments/general",
    image: "/images/practice/treatment-room.jpg",
    imageAlt: "Treatment room at 45 The Green",
  },
  {
    title: "Smile & cosmetics",
    body: "Whitening, alignment and the small changes that make people smile in photographs again.",
    href: "/treatments/cosmetic",
    image: "/images/practice/waiting-room.jpg",
    imageAlt: "Calm practice setting for cosmetic dentistry",
  },
  {
    title: "Implants & repairs",
    body: "Missing teeth, crowns and more complex restorative work — planned carefully, often with Fady for implants.",
    href: "/treatments/implants",
    image: "/images/practice/treatment-room-2.jpg",
    imageAlt: "Restorative dentistry at 45 The Green",
  },
  {
    title: "Urgent help",
    body: "Toothache, broken teeth or swelling — call early and we’ll aim to see you the same day when we can.",
    href: "/treatments/emergencies",
    image: "/images/practice/reception.jpg",
    imageAlt: "Reception at 45 The Green Dental Practice",
  },
] as const;

export function TreatmentsSection() {
  return (
    <section id="treatments" className="section-pad scroll-mt-32 bg-[#f0f3f1]">
      <div className="container-page">
        <Reveal>
          <div className="max-w-xl">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest">
              What we help with
            </p>
            <h2 className="mt-3 font-display text-[2.1rem] font-semibold leading-[1.08] tracking-tight text-ink sm:text-[2.45rem]">
              Four ways people
              <br />
              usually find us
            </h2>
            <p className="mt-4 max-w-md text-[1.02rem] font-medium leading-[1.65] text-muted">
              Full private list on the treatments pages — this is simply where
              most conversations start.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4 md:gap-5 lg:gap-7">
          {pathways.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <Link href={item.href} className="group flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#d4d8d5] md:rounded-2xl">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(min-width: 768px) 22vw, 45vw"
                  />
                </div>
                <h3 className="mt-3 font-display text-base tracking-tight text-ink sm:mt-4 sm:text-xl">
                  {item.title}
                </h3>
                <div className="mt-1.5 flex-1 sm:mt-2">
                  {/* Zero-width float pushes the arrow to the bottom-right on phone */}
                  <span
                    aria-hidden
                    className="float-right h-[calc(100%-2rem)] w-0 sm:hidden"
                  />
                  <span
                    aria-hidden
                    className="float-right clear-right ml-2 inline-flex h-7 w-7 items-center justify-center rounded-full border border-forest/25 text-forest transition group-hover:border-forest group-hover:bg-forest group-hover:text-[#f4fff7] sm:hidden"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3.5 8h9M8.5 4l4 4-4 4" />
                    </svg>
                  </span>
                  <p className="text-[0.82rem] leading-relaxed text-muted sm:text-[0.95rem]">
                    {item.body}
                  </p>
                </div>
                <span className="mt-4 hidden text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 transition group-hover:decoration-forest sm:inline">
                  Read more
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/treatments" className="btn btn-primary">
              All treatments
            </Link>
            <Link
              href="/treatments/denplan"
              className="text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 transition hover:decoration-forest"
            >
              Denplan plans
            </Link>
            <Link
              href="/treatments/emergencies"
              className="text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 transition hover:decoration-forest"
            >
              Same-day emergencies
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
