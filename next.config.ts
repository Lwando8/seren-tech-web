import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/products",
        destination: "/seren-nudge",
        permanent: true,
      },
      {
        source: "/products/:path*",
        destination: "/seren-nudge",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
