"use client";

import { useState } from "react";
import { feeCategories } from "@/content/fees";

export function FeeTabs() {
  const [active, setActive] = useState(feeCategories[0].id);
  const category =
    feeCategories.find((c) => c.id === active) ?? feeCategories[0];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {feeCategories.map((cat) => {
          const selected = cat.id === active;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActive(cat.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                selected
                  ? "bg-forest text-white"
                  : "border border-line bg-white/70 text-muted hover:text-ink"
              }`}
            >
              {cat.title}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-muted">{category.updatedNote}</p>

      <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-line bg-surface-elevated/90">
        <table className="w-full text-left text-sm">
          <tbody>
            {category.items.map((item, index) => (
              <tr
                key={item.name}
                className={index % 2 ? "bg-bg/50" : "bg-transparent"}
              >
                <th className="px-5 py-3.5 font-medium text-ink">{item.name}</th>
                <td className="whitespace-nowrap px-5 py-3.5 text-right font-semibold text-forest">
                  {item.price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
