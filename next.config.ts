import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vacío en local; en el servidor: NEXT_PUBLIC_BASE_PATH=/~john.espejo/brujula
  basePath: process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") || undefined,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
};

export default nextConfig;
