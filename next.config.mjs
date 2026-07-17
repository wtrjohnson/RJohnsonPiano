/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "2mb"
    }
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.squarespace-cdn.com"
      },
      {
        protocol: "https",
        hostname: "static1.squarespace.com"
      }
    ]
  }
};

export default nextConfig;
