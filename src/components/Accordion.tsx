"use client";

import { useState, type ReactNode } from "react";
import { PlusIcon } from "@/components/icons/PlusIcon";

type Item = {
  id: string;
  title: string;
  content: ReactNode;
};

export function Accordion({ items }: { items: Item[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const open = openId === item.id;
        return (
          <div
            key={item.id}
            className={`overflow-hidden rounded-[1.4rem] border bg-white shadow-[0_10px_28px_rgba(18,28,22,0.05)] transition ${
              open
                ? "border-forest/35 shadow-[0_16px_36px_rgba(22,38,28,0.1)]"
                : "border-line hover:border-forest/25"
            }`}
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : item.id)}
            >
              <span className="flex min-w-0 items-start gap-3 sm:gap-4">
                <span
                  aria-hidden
                  className={`mt-1 font-display text-sm font-semibold tabular-nums ${
                    open ? "text-forest" : "text-sage"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-xl leading-snug tracking-tight text-ink sm:text-[1.35rem]">
                  {item.title}
                </span>
              </span>
              <span
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                  open
                    ? "bg-forest text-[#f4fff7]"
                    : "bg-bg-deep text-forest"
                }`}
                aria-hidden
              >
                <PlusIcon open={open} className="h-4 w-4" />
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-line bg-bg-deep/25 px-5 py-4 text-base leading-relaxed text-muted sm:px-6 sm:py-5 sm:pl-[4.25rem]">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
