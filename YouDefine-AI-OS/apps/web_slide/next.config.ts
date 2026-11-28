import type { NextConfig } from "next";
import { lanCandidates } from "./src/lib/public-origin";

const nextConfig: NextConfig = {
  // SSE live-sync responses must not sit in a compressed buffer.
  compress: false,
  // Every detected LAN address, plus private-IP wildcards, so a phone
  // (or a second adapter such as Hyper-V) can load the dev server.
  allowedDevOrigins: ["127.0.0.1", ...lanCandidates(), "192.168.*.*", "10.*.*.*", "172.*.*.*"],
  devIndicators: false,
};

export default nextConfig;
