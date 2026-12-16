import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Heavy, wide grotesque for headings. We keep the variable `wdth` axis so the
// CSS `font-stretch: 125%` can widen it (an Odoo "Obviously"-style look).
// latin-ext is loaded so Lithuanian diacritics (ą č ę ė į š ų ū ž) render.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

// Inter for body copy (light weights handled in CSS).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "RHK Photography — Portfolio",
    template: "%s · RHK Photography",
  },
  description:
    "R.H.K. Photography — family, children, sports, event and café photography in the UAE. The little moments that are easy to miss.",
  keywords: [
    "photography",
    "portfolio",
    "family photographer",
    "children photography",
    "sports photography",
    "event photography",
    "UAE photographer",
    "RHK",
  ],
  openGraph: {
    title: "RHK Photography",
    description: "A portfolio of light, moment and place.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable}`}>
      <body className="relative min-h-screen flex flex-col">
        {/* Film grain + dust, fixed behind everything. */}
        <div aria-hidden="true" className="grain" />
        <div aria-hidden="true" className="dust" />

        <div className="content flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
