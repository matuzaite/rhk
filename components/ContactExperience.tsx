"use client";

import { useState } from "react";
import ContactForm from "@/components/ContactForm";
import {
  CONTACT,
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/SocialIcons";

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

export default function ContactExperience() {
  const [selected, setSelected] = useState<string | null>(null);

  function choosePackage(name: string) {
    setSelected(name);
    // Jump to the form so the choice is reflected right away.
    document
      .getElementById("contact-form")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 pb-10">
      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-white/40">Contact</p>
          <h1 className="mt-4 text-3xl font-semibold sm:text-5xl">
            Let&apos;s work together.
          </h1>
          <p className="mt-5 max-w-md text-white/60 leading-relaxed">
            Tell me a little about what you have in mind — a family session,
            your little ones, a match, an event or your café brand. I&apos;d love
            to hear from you.
          </p>

          <dl className="mt-10 space-y-6 text-sm">
            <div>
              <dt className="eyebrow text-white/40">Phone</dt>
              <dd className="mt-2">
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="text-white/80 hover:text-white"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-white/40">Email</dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-white/80 hover:text-white"
                >
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-white/40">Based in</dt>
              <dd className="mt-2 text-white/80">United Arab Emirates</dd>
            </div>
            <div>
              <dt className="eyebrow text-white/40">Social</dt>
              <dd className="mt-3 flex items-center gap-3">
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#d62976] hover:text-white"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#25D366] hover:text-[#25D366]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div
          id="contact-form"
          className="rounded-sm border border-white/10 bg-white/[0.02] p-6 sm:p-8"
        >
          <ContactForm
            selectedPackage={selected}
            onClearPackage={() => setSelected(null)}
          />
        </div>
      </div>

      {/* Packages */}
      <section className="mt-24">
        <p className="eyebrow text-white/40">Pricing</p>
        <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Packages</h2>
        <p className="mt-3 text-sm text-white/50">
          Tap a package to add it to your message.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {packages.map((pkg) => {
            const isSelected = selected === pkg.name;
            return (
              <button
                key={pkg.name}
                type="button"
                onClick={() => choosePackage(pkg.name)}
                aria-pressed={isSelected}
                className={`flex flex-col rounded-sm border p-7 text-left transition ${
                  isSelected
                    ? "border-white bg-white/[0.08] ring-1 ring-white"
                    : pkg.featured
                      ? "border-white/40 bg-white/[0.05] hover:border-white"
                      : "border-white/10 bg-white/[0.02] hover:border-white/40"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-medium">{pkg.name}</h3>
                  {isSelected && (
                    <span className="text-xs text-white/70">Selected ✓</span>
                  )}
                </div>
                <p className="mt-3 text-3xl font-semibold">{pkg.price}</p>
                <ul className="mt-6 space-y-2.5 text-sm text-white/65">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-white/50" />
                      {f}
                    </li>
                  ))}
                </ul>
                <span
                  className={`mt-6 inline-block text-xs font-medium ${
                    isSelected ? "text-white" : "text-white/50"
                  }`}
                >
                  {isSelected ? "Added to your message" : "Choose this package →"}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-6 text-xs text-white/40">
          All packages do not include transportation charges.
        </p>
      </section>
    </div>
  );
}
