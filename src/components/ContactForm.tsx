"use client";

import { FormEvent, type ReactNode, useState } from "react";

type Status = "idle" | "loading" | "success";

type ContactFormProps = {
  className?: string;
  heading?: ReactNode;
  mode?: "contact" | "booking";
};

/** Client-side demo form — no email backend required for client previews. */
export function ContactForm({
  className = "",
  heading,
  mode = "contact",
}: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const booking = mode === "booking";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 450));
    setStatus("success");
    e.currentTarget.reset();
  }

  if (status === "success") {
    return (
      <div
        className={`flex flex-col rounded-[1.5rem] border border-line bg-white/90 p-6 shadow-[var(--shadow)] sm:p-7 ${className}`}
      >
        {heading ? (
          <div className="mb-6 flex shrink-0 items-baseline justify-between gap-4">
            {heading}
          </div>
        ) : null}
        <div className="flex flex-1 flex-col justify-center">
          <p className="font-display text-2xl text-ink">
            Thanks — message received.
          </p>
          <p className="mt-2 text-muted">
            This is a design preview, so your message was not emailed. For
            urgent dental pain, please call the practice.
          </p>
          <button
            type="button"
            className="btn btn-ghost mt-5 self-start"
            onClick={() => setStatus("idle")}
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`flex flex-col rounded-[1.5rem] border border-line bg-white/90 p-6 shadow-[var(--shadow)] sm:p-7 ${className}`}
    >
      {heading ? (
        <div className="mb-6 flex shrink-0 items-baseline justify-between gap-4">
          {heading}
        </div>
      ) : null}

      <div className="grid shrink-0 gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">First name *</span>
          <input
            required
            name="firstName"
            autoComplete="given-name"
            placeholder="Enter first name"
            className="w-full rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none ring-forest/30 focus:ring-2"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Last name *</span>
          <input
            required
            name="lastName"
            autoComplete="family-name"
            placeholder="Enter last name"
            className="w-full rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none ring-forest/30 focus:ring-2"
          />
        </label>
      </div>

      <div className="mt-4 grid shrink-0 gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Email *</span>
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            placeholder="name@example.com"
            className="w-full rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none ring-forest/30 focus:ring-2"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Phone</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Enter a phone number"
            className="w-full rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none ring-forest/30 focus:ring-2"
          />
        </label>
      </div>

      {booking ? (
        <div className="mt-4 grid shrink-0 gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium text-ink">
              Appointment date *
            </span>
            <input
              required
              name="date"
              placeholder="DD / MM / YYYY"
              className="w-full rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none ring-forest/30 focus:ring-2"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium text-ink">
              Preferred time *
            </span>
            <input
              required
              name="time"
              placeholder="HH:MM"
              className="w-full rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none ring-forest/30 focus:ring-2"
            />
          </label>
        </div>
      ) : null}

      <label className="mt-4 flex min-h-0 flex-1 flex-col text-sm">
        <span className="mb-1.5 block shrink-0 font-medium text-ink">
          Message *
        </span>
        <textarea
          required
          name="message"
          rows={booking ? 4 : 5}
          placeholder={booking ? "Type message here..." : undefined}
          className="min-h-[8rem] w-full flex-1 resize-y rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none ring-forest/30 focus:ring-2 lg:resize-none"
        />
      </label>

      <p className="mt-4 text-sm leading-relaxed text-muted">
        This form does not ask for card numbers, bank details, or payment.
      </p>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-primary mt-5 w-full shrink-0 self-start sm:w-auto"
      >
        {status === "loading"
          ? "Sending…"
          : booking
            ? "Enquire"
            : "Send message"}
      </button>
    </form>
  );
}
