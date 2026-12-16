import Image from "next/image";
import Link from "next/link";
import GalleryGrid from "@/components/GalleryGrid";
import BookingForm from "@/components/BookingForm";
import PillButton from "@/components/PillButton";
import Reveal from "@/components/Reveal";
import WavyUnderline from "@/components/WavyUnderline";
import { CONTACT, InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";
import { getPhotos, pickTall, pickWide } from "@/lib/photos";

// Re-fetch from Supabase at most once an hour so new uploads appear without a rebuild.
export const revalidate = 3600;

const services = [
  "Families",
  "Children",
  "Sports",
  "Events",
  "Café & Brands",
];

export default async function Home() {
  const photos = await getPhotos();
  const portrait = pickTall(photos);
  const heroPhoto = pickWide(photos);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden">
        {/* Darkened portfolio photo as the backdrop */}
        {heroPhoto && (
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt || "Photograph by RHK Photography"}
            fill
            priority
            sizes="100vw"
            unoptimized
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-black/40" />

        {/* Soft lime glow */}
        <div className="lime-glow absolute left-[12%] top-[30%] -z-0" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 animate-fade-up">
          <p className="eyebrow text-white/70">RHK Photography</p>
          <h1 className="h1 mt-5 max-w-4xl">
            Light, moment &amp;{" "}
            <span className="relative inline-block">
              place.
              <WavyUnderline className="absolute -bottom-3 left-0 h-3 w-full text-brand" />
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-white/75">
            A UAE-based photographer capturing families, children, sports,
            events and café brands — the little moments that are easy to miss.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <PillButton href="#gallery">View gallery</PillButton>
            <Link
              href="#book"
              className="text-sm font-medium text-white/70 underline decoration-white/30 underline-offset-8 transition hover:text-white hover:decoration-white"
            >
              Book a session
            </Link>
          </div>
        </div>

        {/* Vertical social links (desktop only) */}
        <div className="absolute right-8 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-5 lg:flex">
          <span className="h-16 w-px bg-white/20" />
          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-white/60 transition hover:text-brand"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="text-white/60 transition hover:text-brand"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <span className="h-16 w-px bg-white/20" />
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-20 mx-auto max-w-6xl px-6 py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal
            direction="left"
            className="relative aspect-[4/5] overflow-hidden rounded-sm bg-white/5"
          >
            {portrait && (
              <Image
                src={portrait.src}
                alt={portrait.alt || "Portrait by R.H.K. Photography"}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                unoptimized
                className="object-cover"
              />
            )}
          </Reveal>

          <Reveal direction="right" delay={120}>
            <p className="eyebrow text-white/40">About</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-5xl">
              Hi, I&apos;m Rugile — the eye behind R.H.K.
            </h2>
            <div className="mt-6 space-y-4 text-white/65 leading-relaxed">
              <p>
                I&apos;m the photographer behind R.H.K. Photography, based in the
                UAE. The name comes from my initial and those of my two children,
                Hiba and Khalifa. They inspired me to pick up my camera again
                after a ten-year break, and they&apos;re a big part of why I love
                photographing the little moments that are so easy to miss.
              </p>
              <p>
                I photograph families, children, sports, events and café brands.
                I&apos;m drawn to the moments in between — the laugh after a
                family portrait, the look of concentration before a match, or the
                first pour of coffee in the morning. I love catching those
                details because they make each gallery feel personal.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {services.map((s, i) => (
                <Reveal
                  key={s}
                  as="span"
                  direction="scale"
                  delay={220 + i * 70}
                  className="inline-block rounded-full border border-white/20 px-4 py-1.5 text-xs text-white/70"
                >
                  {s}
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section
        id="gallery"
        className="scroll-mt-20 mx-auto max-w-6xl px-6 pb-24"
      >
        <Reveal as="header" className="mb-12 max-w-2xl">
          <p className="eyebrow text-white/40">Portfolio</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-5xl">Gallery</h2>
          <p className="mt-4 text-white/60">
            A selection of recent work. Filter by category, and click any image
            to view it full-screen.
          </p>
        </Reveal>

        {/* `once` is important: the grid grows tall when expanded, and a
            re-hiding reveal can get stuck invisible on an element taller than
            the viewport. Reveal once, then stay visible. */}
        <Reveal delay={120} once>
          <GalleryGrid photos={photos} limit={3} />
        </Reveal>
      </section>

      {/* Book: pick a package and send a message — last section before the footer */}
      <section id="book" className="scroll-mt-20 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="eyebrow text-white/40">Booking</p>
            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
              Book a session
            </h2>
            <p className="mt-3 text-sm text-white/50">
              Choose a package and tell me about your project.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-8">
            <BookingForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
