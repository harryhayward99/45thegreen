import type { ReactNode } from "react";

type SectionIntroProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  as?: "h1" | "h2";
  /** short tick (default) or longer hairline rule */
  dash?: "short" | "rule";
  /** Optional control to the left of the eyebrow (e.g. back link) */
  leading?: ReactNode;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

/** Eyebrow + dash above the title — shared section / page heading pattern. */
export function SectionIntro({
  eyebrow,
  title,
  description,
  as = "h2",
  dash = "short",
  leading,
  className = "",
  titleClassName = "mt-0 max-w-xl font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl",
  descriptionClassName = "mt-4 max-w-2xl text-lg leading-relaxed text-muted",
}: SectionIntroProps) {
  const Title = as;

  const dashClass = dash === "rule" ? "section-rule" : "section-dash";

  return (
    <div className={className}>
      {eyebrow || leading ? (
        <div className="flex items-start gap-2.5">
          {leading ? <div className="mt-[-2px]">{leading}</div> : null}
          {eyebrow ? (
            <div className="w-fit max-w-full">
              <p className="eyebrow">{eyebrow}</p>
              <span aria-hidden className={`${dashClass} !w-full`} />
            </div>
          ) : (
            <span aria-hidden className={dashClass} />
          )}
        </div>
      ) : (
        <span aria-hidden className={dashClass} />
      )}
      <Title className={titleClassName}>{title}</Title>
      {description ? (
        <div className={descriptionClassName}>{description}</div>
      ) : null}
    </div>
  );
}
