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
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <div
            key={item.id}
            className="overflow-hidden rounded-[1.4rem] border border-line bg-surface-elevated/80"
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : item.id)}
            >
              <span className="font-display text-xl tracking-tight text-ink">
                {item.title}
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
                <div className="border-t border-line px-5 py-4 text-muted leading-relaxed">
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
