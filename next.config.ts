/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizeCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbo: false,   // <- DISABLE TURBOPACK
};

module.exports = nextConfig;
