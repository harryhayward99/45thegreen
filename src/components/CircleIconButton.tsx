import type { ButtonHTMLAttributes, ReactNode } from "react";

type CircleIconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  tone?: "light" | "soft" | "solid";
  size?: "sm" | "md";
};

const tones = {
  light:
    "border border-line bg-white text-forest hover:border-forest hover:bg-bg",
  soft: "border border-transparent bg-bg-deep text-forest hover:bg-mint/40",
  solid:
    "border border-transparent bg-forest text-[#f4fff7] hover:bg-forest-deep",
} as const;

const sizes = {
  sm: "h-9 w-9",
  md: "h-11 w-11",
} as const;

/** Round control with a reliably centred icon */
export function CircleIconButton({
  children,
  tone = "light",
  size = "md",
  className = "",
  type = "button",
  ...props
}: CircleIconButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex shrink-0 items-center justify-center rounded-full transition ${sizes[size]} ${tones[tone]} ${className}`}
      {...props}
    >
      <span className="flex items-center justify-center leading-none">
        {children}
      </span>
    </button>
  );
}
