import Image from "next/image";
import Link from "next/link";
import ThreeBackground from "@/components/ThreeBackground";
import ContactExperience from "@/components/ContactExperience";
import GalleryGrid from "@/components/GalleryGrid";
import { getPhotos, pickTall } from "@/lib/photos";

// Re-fetch from Supabase at most once an hour so new uploads appear without a rebuild.
export const revalidate = 3600;

// High-resolution hero image pulled from the web (Unsplash).
const hero = {
  src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2400&q=80",
  alt: "Photographer capturing a candid moment in warm natural light",
};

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

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[88vh] items-center justify-center overflow-hidden bg-white/5">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-[#0a0a0a]" />
        {/* Animated three.js particle field layered over the hero image */}
        <ThreeBackground />

        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center animate-fade-up">
          <p className="eyebrow text-white/70">RHK Photography</p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Light, moment &amp; place.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-white/70 sm:text-lg">
            A UAE-based photographer capturing families, children, sports,
            events and café brands — the little moments that are easy to miss.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="#gallery"
              className="rounded-full bg-white px-7 py-3 text-sm font-medium text-black transition hover:bg-white/85"
            >
              View Gallery
            </Link>
            <Link
              href="#contact"
              className="rounded-full border border-white/30 px-7 py-3 text-sm font-medium text-white transition hover:border-white"
            >
              Book a Session
            </Link>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20">
        <ContactExperience />
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-20 mx-auto max-w-6xl px-6 py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-white/5">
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
          </div>

          <div>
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
              {services.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/20 px-4 py-1.5 text-xs text-white/70"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section
        id="gallery"
        className="scroll-mt-20 mx-auto max-w-6xl px-6 pb-24"
      >
        <header className="mb-12 max-w-2xl">
          <p className="eyebrow text-white/40">Portfolio</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-5xl">Gallery</h2>
          <p className="mt-4 text-white/60">
            A selection of recent work. Filter by category, and click any image
            to view it full-screen.
          </p>
        </header>

        <GalleryGrid photos={photos} limit={3} />
      </section>
    </>
  );
}
