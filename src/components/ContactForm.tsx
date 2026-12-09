"use client";

import { FormEvent, type ReactNode, useState } from "react";

type Status = "idle" | "loading" | "success";
type PatientType = "new" | "existing";
type TimeOfDay = "" | "morning" | "afternoon";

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
  const [patientType, setPatientType] = useState<PatientType>("new");
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("");
  const booking = mode === "booking";
  const minDate = new Date().toISOString().slice(0, 10);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 450));
    setStatus("success");
    setPatientType("new");
    setTimeOfDay("");
    e.currentTarget.reset();
  }

  if (status === "success") {
    return (
      <div
        className={`flex flex-col rounded-xl border border-[#d4d8d5] bg-[#fbfcfa] p-6 shadow-[0_24px_60px_rgba(12,28,20,0.08)] sm:p-7 md:rounded-2xl ${className}`}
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
      className={`flex flex-col rounded-xl border border-[#d4d8d5] bg-[#fbfcfa] p-6 shadow-[0_24px_60px_rgba(12,28,20,0.08)] sm:p-7 md:rounded-2xl ${className}`}
    >
      {heading ? (
        <div className="mb-6 flex shrink-0 items-baseline justify-between gap-4">
          {heading}
        </div>
      ) : null}

      <fieldset className="shrink-0">
        <legend className="mb-2 text-sm font-medium text-ink">
          Are you a patient here?
        </legend>
        <input type="hidden" name="patientType" value={patientType} />
        <div
          className="grid grid-cols-2 gap-2 rounded-2xl border border-line bg-bg/40 p-1"
          role="radiogroup"
          aria-label="New or existing patient"
        >
          {(
            [
              { id: "new", label: "New patient" },
              { id: "existing", label: "Existing patient" },
            ] as const
          ).map((option) => {
            const active = patientType === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setPatientType(option.id)}
                className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-forest text-[#f4fff7] shadow-[0_8px_18px_rgba(22,38,28,0.16)]"
                    : "text-muted hover:text-ink"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-4 grid shrink-0 gap-4 sm:grid-cols-2">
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
              Preferred date{" "}
              <span className="font-normal text-muted">(optional)</span>
            </span>
            <input
              type="date"
              name="date"
              min={minDate}
              className="w-full rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none ring-forest/30 focus:ring-2"
            />
          </label>
          <div className="block text-sm">
            <span className="mb-1.5 block font-medium text-ink">
              Preferred time{" "}
              <span className="font-normal text-muted">(optional)</span>
            </span>
            <input type="hidden" name="time" value={timeOfDay} />
            <div
              className="grid grid-cols-2 gap-2 rounded-2xl border border-line bg-bg/40 p-1"
              role="radiogroup"
              aria-label="Preferred time of day"
            >
              {(
                [
                  { id: "morning", label: "Morning" },
                  { id: "afternoon", label: "Afternoon" },
                ] as const
              ).map((option) => {
                const active = timeOfDay === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() =>
                      setTimeOfDay((current) =>
                        current === option.id ? "" : option.id,
                      )
                    }
                    className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                      active
                        ? "bg-forest text-[#f4fff7] shadow-[0_8px_18px_rgba(22,38,28,0.16)]"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}

      <label className="mt-4 flex min-h-0 flex-1 flex-col text-sm">
        <span className="mb-1.5 block shrink-0 font-medium text-ink">
          Brief description of how we can help *
        </span>
        <textarea
          required
          name="message"
          rows={booking ? 4 : 5}
          placeholder={
            booking
              ? "e.g. check-up, hygienist, whitening, emergency, Denplan, implants…"
              : "e.g. new patient visit, check-up, hygienist, whitening, emergency, Denplan, implants…"
          }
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
