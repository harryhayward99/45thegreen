import Image from "next/image";

export type BeforeAfterPair = {
  before: string;
  after: string;
  caption?: string;
};

type BeforeAfterProps = {
  pairs: BeforeAfterPair[];
  title?: string;
  description?: string;
};

export function BeforeAfter({
  pairs,
  title = "Before & after",
  description,
}: BeforeAfterProps) {
  return (
    <div>
      <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 max-w-2xl text-base text-muted">{description}</p>
      ) : null}

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {pairs.map((pair) => (
          <figure key={`${pair.before}-${pair.after}`} className="min-w-0">
            <div className="grid grid-cols-2 gap-2">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-bg-deep">
                <Image
                  src={pair.before}
                  alt="Before treatment"
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 25vw, 50vw"
                />
                <span className="absolute left-2 top-2 rounded-full bg-ink/75 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-white">
                  Before
                </span>
              </div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-bg-deep">
                <Image
                  src={pair.after}
                  alt="After treatment"
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 25vw, 50vw"
                />
                <span className="absolute left-2 top-2 rounded-full bg-forest/90 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[#f4fff7]">
                  After
                </span>
              </div>
            </div>
            {pair.caption ? (
              <figcaption className="mt-3 text-sm text-muted">
                {pair.caption}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>
    </div>
  );
}
