"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

interface ContactFormProps {
  /** Package chosen from the pricing cards, shown and sent with the message. */
  selectedPackage?: string | null;
  onClearPackage?: () => void;
}

export default function ContactForm({
  selectedPackage,
  onClearPackage,
}: ContactFormProps = {}) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      // No backend is wired up yet — simulate a request so the UX is complete.
      // Swap this for a POST to /api/contact or a service like Formspree/Resend.
      await new Promise((resolve) => setTimeout(resolve, 900));
      // eslint-disable-next-line no-console
      console.log("Contact submission:", data);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-white/15 bg-white/[0.03] p-8 text-center">
        <p className="text-lg font-medium">Thanks — message sent.</p>
        <p className="mt-2 text-sm text-white/55">
          I&apos;ll get back to you within a couple of days.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm text-white/60 underline underline-offset-4 hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {selectedPackage && (
        <div className="flex items-center justify-between rounded-sm border border-white/25 bg-white/[0.06] px-4 py-3 text-sm">
          <span>
            <span className="text-white/50">Package:</span>{" "}
            <span className="font-medium">{selectedPackage}</span>
          </span>
          <button
            type="button"
            onClick={onClearPackage}
            className="text-xs text-white/50 underline underline-offset-4 hover:text-white"
          >
            Clear
          </button>
          <input type="hidden" name="package" value={selectedPackage} />
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" required />
        <Field label="Email" name="email" type="email" required />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Date (optional)" name="date" type="date" />
        <div>
          <label htmlFor="type" className="mb-2 block text-xs text-white/50">
            Session type
          </label>
          <select
            id="type"
            name="type"
            className="w-full rounded-sm border border-white/15 bg-white/[0.03] px-4 py-3 text-sm outline-none transition focus:border-white/50 [&>option]:bg-neutral-800 [&>option]:text-white"
            defaultValue="families"
          >
            <option value="families">Families</option>
            <option value="children">Children</option>
            <option value="sports">Sports</option>
            <option value="events">Events</option>
            <option value="cafe">Café &amp; Brands</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-xs text-white/50">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell me about your project…"
          className="w-full resize-none rounded-sm border border-white/15 bg-white/[0.03] px-4 py-3 text-sm outline-none transition placeholder:text-white/30 focus:border-white/50"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-400">
          Something went wrong. Please try again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-white px-7 py-3 text-sm font-medium text-black transition hover:bg-white/85 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-xs text-white/50">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className={`w-full rounded-sm border border-white/15 bg-white/[0.03] px-4 py-3 text-sm outline-none transition placeholder:text-white/30 focus:border-white/50 ${
          type === "date" ? "[color-scheme:dark]" : ""
        }`}
      />
    </div>
  );
}
