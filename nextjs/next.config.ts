import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.STANDALONE_BUILD === "true" ? "standalone" : undefined,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "gitcards.api.victorlisbronzo.me",
        port: "",
        pathname: "/**",
      },
    ]
  },
  transpilePackages: [
    // "@gitcards/nodejs",
    "@gitcards/packages",
    "@gitcards/database",
  ],
  serverExternalPackages: ["@prisma/client", "prisma", "@gitcards/nodejs"],
  webpack: (config) => {
    config.resolve.extensionAlias = {
      ".js": [".ts", ".tsx", ".js", ".jsx"],
      ".mjs": [".mts", ".mjs"],
      ".cjs": [".cts", ".cjs"],
    };
    config.externals = [...(config.externals || []), "@prisma/client"];
    return config;
  },
  // turbopack: {
  //   root: "../"
  // }
};

export default nextConfig;
