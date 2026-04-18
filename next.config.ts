import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  serverExternalPackages: ['openai'],
  productionBrowserSourceMaps: false,
};

export default nextConfig;
