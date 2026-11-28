/** @type {import("next").NextConfig} */
const config = {
  devIndicators: false,
  output: "export",
  trailingSlash: true,
  experimental: {
    optimizePackageImports: ["@chakra-ui/react"],
  },
};

export default config;
