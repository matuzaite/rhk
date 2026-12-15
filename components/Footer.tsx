import {
  CONTACT,
  InstagramIcon,
  WhatsAppIcon,
  EmailIcon,
} from "@/components/SocialIcons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 mt-24">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="text-lg font-semibold tracking-[0.2em] uppercase">
              RHK<span className="text-white/40">.</span>
            </p>
          </div>

          <div className="text-sm">
            <div>
              <p className="eyebrow text-white/40">Social</p>
              <div className="mt-4 flex items-center gap-3">
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#d62976] hover:text-white"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#25D366] hover:text-[#25D366]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  aria-label="Email"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#EA4335] hover:text-[#EA4335]"
                >
                  <EmailIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/40">
          <p>© {year} RHK Photography. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
