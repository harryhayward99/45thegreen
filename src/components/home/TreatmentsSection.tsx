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
              Three ways people
              <br />
              usually find us
            </h2>
            <p className="mt-4 max-w-md text-[1.02rem] font-medium leading-[1.65] text-muted">
              Full private list on the treatments pages — this is simply where
              most conversations start.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3 md:gap-5 lg:gap-7">
          {pathways.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <Link href={item.href} className="group flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#d4d8d5] md:rounded-2xl">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(min-width: 768px) 30vw, 100vw"
                  />
                </div>
                <h3 className="mt-4 font-display text-xl tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">
                  {item.body}
                </p>
                <span className="mt-4 text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 transition group-hover:decoration-forest">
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
              href="/#contact"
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
