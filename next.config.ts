import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: {},
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL
  },
  images: {
    domains: ["nurkeldi-public-asset-bucket.s3.us-west-2.amazonaws.com"]
  }
};

export default nextConfig;
