import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  // Avoid auto-generating assistant rule files in this project.
  agentRules: false,
} as NextConfig;

export default nextConfig;
