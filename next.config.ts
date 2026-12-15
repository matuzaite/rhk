import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the dev server's client JS/HMR to load when the site is opened from
  // another device on the local network (e.g. testing on a phone via the LAN
  // IP). Without this, Next.js blocks these cross-origin dev resources, so the
  // page renders but never hydrates — nothing is clickable. Add your machine's
  // LAN IP(s) here; it's printed as the "Network" URL when `npm run dev` starts.
  allowedDevOrigins: ["192.168.49.41"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "jrwgcyepleksyohnvbxv.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      // Hero background image is served from Unsplash.
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
