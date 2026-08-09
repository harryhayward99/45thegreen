"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      firstName: String(data.get("firstName") || "").trim(),
      lastName: String(data.get("lastName") || "").trim(),
      email: String(data.get("email") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      message: String(data.get("message") || "").trim(),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Something went wrong");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-[1.5rem] border border-line bg-white/90 p-6">
        <p className="font-display text-2xl text-ink">Thanks — message sent.</p>
        <p className="mt-2 text-muted">
          We’ll get back to you as soon as we can. For urgent dental pain, please
          call the practice.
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
      <label className="mt-4 block text-sm">
        <span className="mb-1.5 block font-medium text-ink">Email *</span>
        <input
          required
          type="email"
          name="email"
          className="w-full rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none ring-forest/30 focus:ring-2"
        />
      </label>
      <label className="mt-4 block text-sm">
        <span className="mb-1.5 block font-medium text-ink">Phone</span>
        <input
          type="tel"
          name="phone"
          className="w-full rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none ring-forest/30 focus:ring-2"
        />
      </label>
      <label className="mt-4 block text-sm">
        <span className="mb-1.5 block font-medium text-ink">Message *</span>
        <textarea
          required
          name="message"
          rows={5}
          className="w-full resize-y rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none ring-forest/30 focus:ring-2"
        />
      </label>

      {status === "error" ? (
        <p className="mt-3 text-sm text-red-700">{error}</p>
      ) : null}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-primary mt-5 w-full sm:w-auto"
      >
        {status === "loading" ? "Sending…" : "Request a callback"}
      </button>
    </form>
  );
}
