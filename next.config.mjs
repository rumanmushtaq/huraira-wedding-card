/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes a ready-to-host site to /out
  output: 'export',
  // The invite sets up its animations once; strict mode would run them twice in dev
  reactStrictMode: false,
  images: { unoptimized: true },
};
export default nextConfig;
