import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  basePath: "/hehe",

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
