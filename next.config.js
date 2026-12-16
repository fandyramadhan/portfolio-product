/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Lets a second dev/build run side by side without clobbering `.next`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

module.exports = nextConfig;
