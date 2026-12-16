"use client";

import { useState } from "react";
import ContactForm from "@/components/ContactForm";

// Real, existing pricing — do not invent or change these values.
const packages = [
  {
    name: "Mini Session",
    price: "400 AED",
    features: ["30 minutes", "15 edited photos", "All unedited photos"],
  },
  {
    name: "Signature Session",
    price: "700 AED",
    featured: true,
    features: ["1 hour", "25 edited photos", "All unedited photos"],
  },
  {
    name: "Extended Session",
    price: "1300 AED",
    features: [
      "1 hour 30 minutes",
      "35 edited photos",
      "All unedited photos",
      "USB flash drive",
      "Short video",
    ],
  },
];

/**
 * The booking form: the package selection lives at the top of the form as a
 * selectable field, followed by the message fields. Selecting a package sets
 * it on the form so it's submitted together with the message.
 */
export default function BookingForm() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div
      id="contact-form"
      className="rounded-sm border border-white/10 bg-white/[0.02] p-6 sm:p-8"
    >
      <fieldset>
        <legend className="mb-1 block text-xs text-white/50">
          Choose a package
        </legend>
        <p className="mb-5 text-xs text-white/40">
          Pick one to add it to your message. All packages do not include
          transportation charges.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {packages.map((pkg) => {
            const isSelected = selected === pkg.name;
            return (
              <button
                key={pkg.name}
                type="button"
                onClick={() => setSelected(isSelected ? null : pkg.name)}
                aria-pressed={isSelected}
                className={`flex flex-col rounded-sm border p-5 text-left transition ${
                  isSelected
                    ? "border-white bg-white/[0.08] ring-1 ring-white"
                    : pkg.featured
                      ? "border-white/40 bg-white/[0.05] hover:border-white"
                      : "border-white/10 bg-white/[0.02] hover:border-white/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-medium">{pkg.name}</h3>
                  {isSelected && (
                    <span className="text-xs text-white/70">Selected ✓</span>
                  )}
                </div>
                <p className="mt-2 text-2xl font-semibold">{pkg.price}</p>
                <ul className="mt-4 space-y-2 text-xs text-white/65">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-white/50" />
                      {f}
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8">
        <ContactForm selectedPackage={selected} />
      </div>
    </div>
  );
}
