type ChevronIconProps = {
  direction?: "left" | "right" | "up" | "down";
  className?: string;
};

const rotate = {
  left: "rotate-180",
  right: "",
  up: "-rotate-90",
  down: "rotate-90",
} as const;

export function ChevronIcon({
  direction = "right",
  className = "h-4 w-4",
}: ChevronIconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${className} ${rotate[direction]} block`}
      aria-hidden
    >
      <path d="M6 3.2 10.8 8 6 12.8" />
    </svg>
  );
}
