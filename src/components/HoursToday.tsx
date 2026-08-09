"use client";

import { formatTime, getTodayHours } from "@/content/site";

export function HoursToday({ className = "" }: { className?: string }) {
  const today = getTodayHours();
  const label = today.note
    ? today.note
    : `${formatTime(today.open!)} – ${formatTime(today.close!)}`;

  const openNow =
    !today.note &&
    (() => {
      const now = new Date();
      const mins = now.getHours() * 60 + now.getMinutes();
      const [oh, om] = today.open!.split(":").map(Number);
      const [ch, cm] = today.close!.split(":").map(Number);
      return mins >= oh * 60 + om && mins < ch * 60 + cm;
    })();

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-3 py-1.5 text-sm ${className}`}
    >
      <span
        className={`h-2 w-2 rounded-full ${openNow ? "bg-forest" : "bg-sage"}`}
      />
      <span className="font-medium text-ink">
        {today.day}
        {openNow ? " · Open now" : today.note ? "" : " · Hours"}
      </span>
      <span className="text-muted">{label}</span>
    </div>
  );
}
