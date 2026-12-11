import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Let the dev server be opened from other devices on the LAN (e.g. http://192.168.0.61:3000).
  allowedDevOrigins: ["192.168.*.*"],
  async redirects() {
    return [{ source: "/articles/:path*", destination: "/#interests", permanent: false }];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "framerusercontent.com",
      },
    ],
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
