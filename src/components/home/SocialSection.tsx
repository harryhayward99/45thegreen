import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { parking, site } from "@/content/site";

const posts = [
  {
    title: "New patients welcome",
    body: "New patient consultation £99 — full exam, X-rays and oral cancer screening.",
    image: "/images/practice/reception.jpg",
  },
  {
    title: "Same-day emergencies",
    body: "Call early and we will do our best to see you the same day.",
    image: "/images/practice/treatment-room.jpg",
  },
  {
    title: "Whitening from £410",
    body: "Professional whitening trays for a brighter, natural-looking smile.",
    image: "/images/offers/whitening-after.png",
  },
  {
    title: "Denplan from £15.20",
    body: "Spread the cost of routine care with Denplan Care or Essentials.",
    image: "/images/practice/waiting-room.jpg",
  },
  {
    title: "Implants with Fady",
    body: "Implant treatment led by Dr Fady Michel Tadros.",
    image: "/images/practice/treatment-room-2.jpg",
  },
  {
    title: "Free parking",
    body: parking.free,
    image: "/images/practice/outside.jpg",
  },
];

export function SocialSection() {
  const loop = [...posts, ...posts];

  return (
    <section id="social" className="section-pad scroll-mt-32 overflow-hidden pb-24">
      <div className="container-page">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Social</p>
              <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
                Recent posts
              </h2>
              <p className="mt-4 max-w-xl text-lg text-muted">
                Follow @{site.instagram} on Instagram for practice updates and
                smile stories.
              </p>
            </div>
            <a
              href={site.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              @{site.instagram}
            </a>
          </div>
        </Reveal>
      </div>

      <div className="mt-10">
        <div className="marquee !h-auto !whitespace-normal py-5 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <div className="marquee-track !h-auto !items-stretch !gap-4 py-1">
            {loop.map((post, index) => (
              <a
                key={`${post.title}-${index}`}
                href={site.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="my-1 w-[17.5rem] shrink-0 overflow-hidden rounded-[1.5rem] border border-line bg-white/90 shadow-[0_14px_36px_rgba(22,38,28,0.12)] transition hover:-translate-y-0.5 hover:border-forest/30 sm:w-[20rem]"
              >
                <div className="relative aspect-[5/4]">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="320px"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                    45 The Green
                  </p>
                  <h3 className="mt-2 font-display text-xl tracking-tight text-ink">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {post.body}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
