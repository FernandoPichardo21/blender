import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Use empty turbopack config to enable Turbopack without warnings
  turbopack: {},

  // Allow cross-origin requests for 3D assets loaded via object URLs
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
