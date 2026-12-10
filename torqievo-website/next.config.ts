import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the project folder, so a stray package-lock.json in a parent folder can't confuse Next.js.
  turbopack: { root: __dirname },
  outputFileTracingRoot: __dirname,
  cacheComponents: true,
  partialPrefetching: true,
  // Tailwind is wired through postcss.config.mjs so it works with Turbopack and webpack.
};

export default nextConfig;
