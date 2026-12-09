import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dxhef6dju/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dqje367sj/**",
      },
    ],
  },
};

export default nextConfig;
