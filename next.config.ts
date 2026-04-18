import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['openai'],
  productionBrowserSourceMaps: false,
};

export default nextConfig;
