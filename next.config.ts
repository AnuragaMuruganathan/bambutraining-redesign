import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    qualities: [75, 85],
    // Sources are already WebP; one output format halves the variants Vercel generates and caches.
    formats: ["image/webp"],
    // Fewer breakpoints than the defaults (no 2048/3840): no source is wider than 1920px.
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [48, 96, 128, 256, 384],
    // Static imports are content-hashed, so optimized copies can be cached for a month.
    minimumCacheTTL: 2678400,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
