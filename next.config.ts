import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Phone / LAN se dev server kholne ke liye (har * ek hostname label hai)
  allowedDevOrigins: ["192.168.1.7", "192.168.*.*", "10.*.*.*", "*.local"],
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;