/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "static.wixstatic.com" },
    ],
  },
  async redirects() {
    // Reserve for old Wix URL paths after launch.
    return [];
  },
};

export default nextConfig;
