import Image from "next/image";

type SiteLogoProps = {
  className?: string;
  /** Display height in px when not overridden by className. */
  size?: number;
  priority?: boolean;
};

export function SiteLogo({
  className = "",
  size = 48,
  priority = false,
}: SiteLogoProps) {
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
