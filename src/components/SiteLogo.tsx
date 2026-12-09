import Image from "next/image";

type SiteLogoProps = {
  className?: string;
  /** Display height in px when not overridden by className. */
  size?: number;
  priority?: boolean;
  /** Tight circular mark only (no black padding). */
  mark?: boolean;
};

export function SiteLogo({
  className = "",
  size = 48,
  priority = false,
  mark = false,
}: SiteLogoProps) {
  if (mark) {
    return (
      <Image
        src="/images/logo-mark.png"
        alt="45 The Green"
        width={443}
        height={443}
        priority={priority}
        className={
          className.includes("rounded")
            ? `shrink-0 object-cover ${className}`
            : `shrink-0 rounded-full object-cover ${className}`
        }
        style={{ height: size, width: size }}
      />
    );
  }

  return (
    <Image
      src="/images/logo.png"
      alt="45 The Green"
      width={288}
      height={256}
      priority={priority}
      className={`shrink-0 object-contain ${className}`}
      style={{ height: size, width: "auto" }}
    />
  );
}
