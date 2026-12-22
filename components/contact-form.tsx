"use client";

import { useState } from "react";

const INTERESTS = [
  "Custom software",
  "Software support and maintenance",
  "AI Audit",
  "AIOS Implementation",
  "Fractional Head of Marketing",
  "Speaking / Podcast",
  "Other",
];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const data = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (!res.ok) throw new Error("Bad response");
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-paper/[0.03] p-7 ring-1 ring-paper/15 sm:p-10"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field name="firstName" label="First name" required />
        <Field name="lastName" label="Last name" required />
        <Field name="email" type="email" label="Email" required className="sm:col-span-2" />
        <SelectField
          name="interest"
          label="I’m interested in"
          options={INTERESTS}
          className="sm:col-span-2"
        />
        <TextareaField name="message" label="Message" required className="sm:col-span-2" />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-paper/55">
          Or email{" "}
          <a href="mailto:rj@ronjames.app" className="underline">
            rj@ronjames.app
          </a>{" "}
          directly.
        </p>
        <button type="submit" disabled={status === "submitting"} className="btn-on-dark">
          {status === "submitting" ? "Sending…" : "Submit"}
        </button>
      </div>

      {status === "success" && (
        <p className="mt-4 text-sm text-emerald-300">
          Got it — I’ll be in touch shortly.
        </p>
      )}
      {status === "error" && (
        <p className="mt-4 text-sm text-red-300">
          Something went wrong. Try emailing rj@ronjames.app directly.
        </p>
      )}
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  className = "",
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-paper/55">
        {label}
        {required && <span className="ml-0.5 text-paper">*</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-xl border border-paper/15 bg-transparent px-4 py-3 text-paper outline-none transition focus:border-paper"
      />
    </label>
  );
}

function SelectField({
  name,
  label,
  options,
  className = "",
}: {
  name: string;
  label: string;
  options: string[];
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-paper/55">
        {label}
      </span>
      <select
        name={name}
        defaultValue=""
        className="mt-2 w-full rounded-xl border border-paper/15 bg-ink px-4 py-3 text-paper outline-none transition focus:border-paper"
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function TextareaField({
  name,
  label,
  required,
  className = "",
}: {
  name: string;
  label: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-paper/55">
        {label}
        {required && <span className="ml-0.5 text-paper">*</span>}
      </span>
      <textarea
        name={name}
        required={required}
        rows={5}
        className="mt-2 w-full rounded-xl border border-paper/15 bg-transparent px-4 py-3 text-paper outline-none transition focus:border-paper"
      />
    </label>
  );
}
