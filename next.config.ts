import type { NextConfig } from "next";
import { guides } from "./content/guides";

const legacyCategoryRedirects = guides
  .filter((guide) => guide.id !== "normal-circulation" && ["life", "hospital", "start"].includes(guide.category))
  .map((guide) => ({
    source: `/${guide.category}/${guide.id}`,
    destination: `/conditions/${guide.id}`,
    permanent: true,
  }));

const nextConfig: NextConfig = {
  // Keep share and crawler metadata in <head>, even without JavaScript.
  htmlLimitedBots: /.*/,
  async redirects() {
    return [
      {
        source: "/conditions/normal-circulation",
        destination: "/heart",
        permanent: true,
      },
      ...legacyCategoryRedirects,
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "query", key: "view" }],
          destination: "/legacy-redirect",
        },
      ],
    };
  },
};

export default nextConfig;
