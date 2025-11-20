import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'punkapi.online',
        port: '',
        pathname: '/v3/images/**',
      },
    ],
  },

};


export default nextConfig;
