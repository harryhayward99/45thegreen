"use client";

import { useState } from "react";

type TeamBioProps = {
  paragraphs: string[];
  previewCount?: number;
  className?: string;
};

export function TeamBio({
  paragraphs,
  previewCount = 1,
  className = "",
}: TeamBioProps) {
  const [open, setOpen] = useState(false);
  const needsToggle = paragraphs.length > previewCount;
  const visible = open ? paragraphs : paragraphs.slice(0, previewCount);

  return (
    <div className={className}>
      <div className="space-y-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
        {visible.map((p) => (
          <p key={p.slice(0, 48)}>{p}</p>
        ))}
      </div>
      {needsToggle ? (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="mt-3 text-sm font-bold text-forest transition hover:text-forest-deep"
          aria-expanded={open}
        >
          {open ? "Read less" : "Read more"}
        </button>
      ) : null}
    </div>
  );
}
