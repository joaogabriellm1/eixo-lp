import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  reactStrictMode: true,
  output: "standalone",
  outputFileTracingIncludes: {
    "/**": ["./node_modules/@chakra-ui/**/*"],
  },
};

export default nextConfig;
