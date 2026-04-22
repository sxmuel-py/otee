"use client";

import type { ReactNode } from "react";
import { useState } from "react";

type ContactFormProps = {
  vehicles: string[];
};

export function ContactForm({ vehicles }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="surface-card rounded-[30px] p-6 md:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Name">
          <input
            required
            name="name"
            className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-white px-4 outline-none focus:border-[var(--color-accent)]"
            placeholder="Your full name"
          />
        </Field>
        <Field label="Phone">
          <input
            required
            name="phone"
            className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-white px-4 outline-none focus:border-[var(--color-accent)]"
            placeholder="+234..."
          />
        </Field>
        <Field label="Email">
          <input
            required
            type="email"
            name="email"
            className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-white px-4 outline-none focus:border-[var(--color-accent)]"
            placeholder="you@example.com"
          />
        </Field>
        <Field label="Car of interest">
          <select
            name="car"
            className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-white px-4 outline-none focus:border-[var(--color-accent)]"
            defaultValue=""
          >
            <option value="">Select a vehicle</option>
            {vehicles.map((vehicle) => (
              <option key={vehicle} value={vehicle}>
                {vehicle}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Message" className="mt-5">
        <textarea
          required
          name="message"
          rows={6}
          className="w-full rounded-[24px] border border-[var(--color-line)] bg-white px-4 py-3 outline-none focus:border-[var(--color-accent)]"
          placeholder="Tell us your rental dates, preferred car, pickup plan, or any questions you have."
        />
      </Field>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[var(--color-slate)]">
          {submitted
            ? "Thanks. Your inquiry has been captured in this prototype flow."
            : "This rental form is frontend-only for now and is ready to connect to your backend later."}
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-[var(--color-accent-strong)] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(36,139,255,0.24)] hover:-translate-y-0.5 hover:bg-[var(--color-accent)]"
        >
          Send Booking Request
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={className}>
      <span className="mb-2 block text-sm font-medium text-[var(--color-ink)]">{label}</span>
      {children}
    </label>
  );
}
