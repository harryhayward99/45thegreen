"use client";

import { feeCategories } from "@/content/fees";

export function FeeTabs() {
  return (
    <div className="space-y-10">
      <p className="text-sm text-muted">
        {feeCategories[0]?.updatedNote ?? "Updated June 2026 — prices from"}
      </p>

      {feeCategories.map((category) => (
        <section key={category.id} aria-labelledby={`fees-${category.id}`}>
          <h2
            id={`fees-${category.id}`}
            className="font-display text-xl tracking-tight text-ink sm:text-2xl"
          >
            {category.title}
          </h2>

          <div className="mt-4 overflow-hidden rounded-[1.5rem] border border-line bg-surface-elevated/90">
            <table className="w-full text-left text-sm">
              <tbody>
                {category.items.map((item, index) => (
                  <tr
                    key={item.name}
                    className={index % 2 ? "bg-bg/50" : "bg-transparent"}
                  >
                    <th className="min-w-0 px-4 py-3.5 font-medium text-ink sm:px-5">
                      {item.name}
                    </th>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right font-semibold text-forest sm:px-5">
                      {item.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}
