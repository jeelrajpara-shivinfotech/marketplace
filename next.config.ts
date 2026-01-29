import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    domains: [process.env.NEXT_PUBLIC_IMAGE_DOMAIN || ""],
  },
};

export default nextConfig;