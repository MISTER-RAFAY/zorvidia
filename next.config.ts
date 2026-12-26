import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.zorvidia.net" }],
        destination: "https://zorvidia.net/:path*",
        permanent: true,
      },
      {
        source: "/founders/rafya",
        destination: "/founders/rafay",
        permanent: true,
      },
    ];
  },
  reactCompiler: true,
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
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
