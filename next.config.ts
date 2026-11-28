import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  // « / » mène à la langue du navigateur (anglais si demandé, français sinon).
  async redirects() {
    return [
      { source: "/", has: [{ type: "header", key: "accept-language", value: "^en.*" }], destination: "/en", permanent: false },
      { source: "/", destination: "/fr", permanent: false },
    ];
  },
};

export default nextConfig;
