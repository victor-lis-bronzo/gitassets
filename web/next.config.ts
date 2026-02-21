import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.STANDALONE_BUILD === "true" ? "standalone" : undefined,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "gitassets.api.victorlisbronzo.me",
        port: "",
        pathname: "/**",
      },
    ],
  },
  transpilePackages: [
    // "@gitassets/api",
    // "@gitassets/packages",
    // "@gitassets/database",
  ],
  serverExternalPackages: [
    "@prisma/client",
    "prisma",
    "@gitassets/api",
    "@gitassets/database",
    "@gitassets/packages",
  ],
  webpack: (config) => {
    config.resolve.extensionAlias = {
      ".js": [".ts", ".tsx", ".js", ".jsx"],
      ".mjs": [".mts", ".mjs"],
      ".cjs": [".cts", ".cjs"],
    };
    config.externals = [...(config.externals || []), "@prisma/client"];
    return config;
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "50mb",
    },
  },
  // turbopack: {
  //   root: "../"
  // }
};

export default nextConfig;
