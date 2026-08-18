import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/srta-kim",
  images: {
    unoptimized: true,
  },
  devIndicators: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;