import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep share and crawler metadata in <head>, even without JavaScript.
  htmlLimitedBots: /.*/,
};

export default nextConfig;
