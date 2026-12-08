import Image from "next/image";
import { site } from "@/content/site";

const images = [
  "/images/practice/reception.jpg",
  "/images/practice/outside.jpg",
  "/images/practice/treatment-room-2.jpg",
  "/images/practice/emotive-2.jpg",
  "/images/practice/waiting-room.jpg",
  "/images/practice/treatment-room.jpg",
];

export function GalleryStrip() {
  const loop = [...images, ...images];
  return (
    <section className="overflow-hidden border-y border-line bg-white/40 py-8">
      <div className="container-page mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Instagram</p>
          <span aria-hidden className="section-dash" />
          <h2 className="font-display text-3xl tracking-tight text-ink">
            Follow the daily news
          </h2>
        </div>
        <a
          href={site.instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-forest hover:text-forest-deep"
        >
          @{site.instagram} →
        </a>
      </div>
      <div className="marquee">
        <div className="marquee-track !gap-3">
          {loop.map((src, index) => (
            <div
              key={`${src}-${index}`}
              className="relative h-36 w-52 shrink-0 overflow-hidden rounded-2xl border border-line sm:h-44 sm:w-64"
            >
              <Image
                src={src}
                alt="Life at 45 The Green Dental Practice"
                fill
                className="object-cover"
                sizes="256px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
