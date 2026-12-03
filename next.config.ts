import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Cache Components off: the Cloudflare Workers runtime cannot run them
     (its setTimeout implementation makes the homepage hang / throw 1101),
     which is why the first deploy returned 500. */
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
