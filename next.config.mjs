/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ensure Turbopack resolves from this project, not a parent directory
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
