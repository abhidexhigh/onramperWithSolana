/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["via.placeholder.com", "images.unsplash.com"],
  },
  experimental: {
    serverComponentsExternalPackages: ["@solana/web3.js"],
  },
};

module.exports = nextConfig;
