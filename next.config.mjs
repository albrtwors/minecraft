/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [new URL("https://pngimg.com/d/minecraft_PNG42.png")],
  },
};

export default nextConfig;
