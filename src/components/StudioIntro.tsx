import type { ReactNode } from "react";

type StudioIntroProps = {
  eyebrow: string;
  title: ReactNode;
  accent?: ReactNode;
  description?: ReactNode;
  className?: string;
  as?: "h1" | "h2";
};

/** Landing-matched section intro — open type, no dash/rule. */
export function StudioIntro({
  eyebrow,
  title,
  accent,
  description,
  className = "",
  as = "h2",
}: StudioIntroProps) {
  const Title = as;

  return (
    <div className={`flex max-w-2xl flex-col ${className}`}>
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest">
        {eyebrow}
      </p>
      <Title className="mt-3 font-display text-[2.35rem] font-semibold leading-[1.05] tracking-tight text-ink sm:text-[2.75rem] lg:text-[3rem]">
        {title}
        {accent ? (
          <>
            <br />
            <span className="font-lead italic font-normal text-forest-deep">
              {accent}
            </span>
          </>
        ) : null}
      </Title>
      {description ? (
        <div className="mt-5 max-w-md text-[1.05rem] font-medium leading-[1.6] text-muted lg:mt-6">
          {description}
        </div>
      ) : null}
    </div>
  );
}
