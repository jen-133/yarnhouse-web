import type { NextConfig } from "next";

// GitHub Pages (jen-133.github.io/yarnhouse-web) 로 정적 배포 — 2026-12-06
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/yarnhouse-web",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
