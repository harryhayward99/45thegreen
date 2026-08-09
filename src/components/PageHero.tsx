import { Reveal } from "@/components/Reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="border-b border-line bg-bg-deep/35 pb-6 pt-24 sm:pb-7 sm:pt-[5.5rem]">
      <div className="container-page">
        <Reveal y={16}>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
