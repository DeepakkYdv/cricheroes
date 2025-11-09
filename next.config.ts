/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.cricheroes.in",
        pathname: "**",
      },
    ],
  },
};

export default nextConfig;
