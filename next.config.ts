import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.p5.mlaiworld.com", "127.0.0.1", "*.vercel.run"],
  ...(isGitHubPages
    ? {
        output: "export" as const,
        basePath: "/solargo",
        trailingSlash: true,
      }
    : {}),
  images: {
    formats: ["image/avif", "image/webp"],
    ...(isGitHubPages
      ? { loader: "custom" as const, loaderFile: "./lib/image-loader.ts" }
      : {}),
  },
  poweredByHeader: false,
};

export default nextConfig;
