import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages render per request (language cookie + mock API), so Cache Components is off.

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
