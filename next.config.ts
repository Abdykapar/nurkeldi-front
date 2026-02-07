import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: {},
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static-maps.yandex.ru",
      },
    ],
  },
};

export default nextConfig;
