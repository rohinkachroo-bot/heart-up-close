import type { NextConfig } from "next";
import { guides } from "./content/guides";

const legacyCategoryRedirects = guides
  .filter((guide) => guide.id !== "normal-circulation" && ["life", "hospital", "start"].includes(guide.category))
  .map((guide) => ({
    source: `/${guide.category}/${guide.id}`,
    destination: `/conditions/${guide.id}`,
    permanent: true,
  }));

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), geolocation=(), microphone=()",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin-allow-popups",
  },
  {
    key: "Cross-Origin-Resource-Policy",
    value: "same-origin",
  },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; upgrade-insecure-requests",
  },
];

const nextConfig: NextConfig = {
  // Keep share and crawler metadata in <head>, even without JavaScript.
  htmlLimitedBots: /.*/,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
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
