import type { NextConfig } from "next";

// Every page is static, so the site can also be exported as plain HTML:
// set STATIC_EXPORT=1 before `bun run build` to get an `out/` folder.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(process.env.STATIC_EXPORT === "1" ? { output: "export" as const } : {}),
};

export default nextConfig;
