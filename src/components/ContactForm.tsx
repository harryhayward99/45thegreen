"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "success";

/** Client-side demo form — no email backend required for client previews. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    // Brief delay so the submit state is visible in the demo.
    await new Promise((resolve) => setTimeout(resolve, 450));
    setStatus("success");
    e.currentTarget.reset();
  }

  if (status === "success") {
    return (
      <div className="rounded-[1.5rem] border border-line bg-white/90 p-6">
        <p className="font-display text-2xl text-ink">Thanks — message received.</p>
        <p className="mt-2 text-muted">
          This is a design preview, so your message was not emailed. For urgent
          dental pain, please call the practice.
        </p>
        <button
          type="button"
          className="btn btn-ghost mt-5"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[1.5rem] border border-line bg-white/90 p-6 shadow-[var(--shadow)]"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">First name *</span>
          <input
            required
            name="firstName"
            className="w-full rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none ring-forest/30 focus:ring-2"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Last name *</span>
          <input
            required
            name="lastName"
            className="w-full rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none ring-forest/30 focus:ring-2"
          />
        </label>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Email *</span>
          <input
            required
            type="email"
            name="email"
            className="w-full rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none ring-forest/30 focus:ring-2"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Phone</span>
          <input
            name="phone"
            className="w-full rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none ring-forest/30 focus:ring-2"
          />
        </label>
      </div>

      <label className="mt-4 block text-sm">
        <span className="mb-1.5 block font-medium text-ink">Message *</span>
        <textarea
          required
          name="message"
          rows={5}
          className="w-full resize-y rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none ring-forest/30 focus:ring-2"
        />
      </label>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-primary mt-5 w-full sm:w-auto"
      >
        {status === "loading" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
