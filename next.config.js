/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  swcMinify: true,
  // Static export to ./out, served by Firebase Hosting.
  output: 'export',
  // No Next.js server on Firebase Hosting, so images are served as-is.
  images: { unoptimized: true },
};

module.exports = nextConfig;
