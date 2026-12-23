import type { NextConfig } from "next";

/**
 * The Ideavo webpack tagger is a development-only preview aid. It is excluded
 * from production builds (and therefore from Cloudflare Pages builds) so the
 * deployed site has no extra loader dependency.
 */
const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  // Static export — the built site is a set of plain HTML/CSS/JS files in `out/`,
  // ready to deploy to Cloudflare Pages (or any static host) with no server.
  output: "export",
  reactCompiler: true,
  cacheComponents: false,
  images: {
    unoptimized: true,
  },
  // removing this will lead to preview issues within ideavo iframe.
  allowedDevOrigins: ["**.app", "**.dev", "**.ai"],
  typescript: {
    ignoreBuildErrors: true,
  },
  turbopack: isDev
    ? {
        rules: {
          "*.{jsx,tsx}": {
            condition: { not: 'foreign' },
            loaders: [require.resolve('@ideavo/webpack-tagger')],
          },
        },
      }
    : {},
} as NextConfig;

export default nextConfig;
