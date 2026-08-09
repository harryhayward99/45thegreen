type HeaderMenuButtonProps = {
  open: boolean;
  onClick: () => void;
  className?: string;
  light?: boolean;
};

export function HeaderMenuButton({
  open,
  onClick,
  className = "",
  light = false,
}: HeaderMenuButtonProps) {
  const bar = light ? "bg-white" : "bg-ink";
  return (
    <button
      type="button"
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${
        light
          ? "border-white/25 bg-white/10"
          : "border-line bg-white/70"
      } ${className}`}
      aria-expanded={open}
      aria-label={open ? "Close menu" : "Open menu"}
      onClick={onClick}
    >
      <span className="sr-only">Menu</span>
      <div className="flex w-5 flex-col gap-1.5">
        <span
          className={`h-0.5 rounded-full transition ${bar} ${open ? "translate-y-2 rotate-45" : ""}`}
        />
        <span
          className={`h-0.5 rounded-full transition ${bar} ${open ? "opacity-0" : ""}`}
        />
        <span
          className={`h-0.5 rounded-full transition ${bar} ${open ? "-translate-y-2 -rotate-45" : ""}`}
        />
      </div>
    </button>
  );
}
