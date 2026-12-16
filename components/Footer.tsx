import {
  CONTACT,
  InstagramIcon,
  WhatsAppIcon,
  EmailIcon,
} from "@/components/SocialIcons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="scroll-mt-20 mt-24 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-12">
          {/* Brand + invitation */}
          <div className="max-w-xl">
            <p className="text-lg font-semibold tracking-[0.2em] uppercase">
              RHK<span className="text-white/40">.</span>
            </p>
            <h2 className="mt-5 text-2xl font-semibold sm:text-3xl">
              Let&apos;s work together.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Tell me a little about what you have in mind — a family session,
              your little ones, a match, an event or your café brand. I&apos;d
              love to hear from you.
            </p>
          </div>

          {/* Contact details — spread evenly across the width */}
          <dl className="flex flex-col gap-10 text-sm sm:flex-row sm:flex-wrap sm:justify-evenly sm:gap-6">
            <div>
              <dt className="eyebrow text-white/40">Phone</dt>
              <dd className="mt-2">
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="text-white/80 transition hover:text-white"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-white/40">Based in</dt>
              <dd className="mt-2 text-white/80">Dubai</dd>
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
                <a
                  href={`mailto:${CONTACT.email}`}
                  aria-label="Email"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#EA4335] hover:text-[#EA4335]"
                >
                  <EmailIcon className="h-5 w-5" />
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-xs text-white/40">
          <p>© {year} RHK Photography. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
