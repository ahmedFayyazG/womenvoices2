import path from "node:path";
const nextConfig = {
  outputFileTracingRoot: path.resolve(process.cwd()),
  images: { unoptimized: true },
};
export default nextConfig;
