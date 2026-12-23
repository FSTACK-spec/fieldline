import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  ...(process.env.CODEX_PREVIEW_HOST
    ? { allowedDevOrigins: [process.env.CODEX_PREVIEW_HOST] }
    : {}),
};
export default config;
