type PlusIconProps = {
  open?: boolean;
  className?: string;
};

/** Plus that becomes a minus when open — centred stroke paths */
export function PlusIcon({ open = false, className = "h-4 w-4" }: PlusIconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={`${className} block`}
      aria-hidden
    >
      <path d="M3.5 8h9" />
      {!open ? <path d="M8 3.5v9" /> : null}
    </svg>
  );
}
