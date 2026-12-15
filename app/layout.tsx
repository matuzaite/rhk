import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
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
    <html lang="en" className={geistSans.variable}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
