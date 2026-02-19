/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Transpile Contentstack Studio packages so ESM resolution works during SSR/build
  transpilePackages: [
    "@contentstack/studio-react",
    "@contentstack/delivery-sdk",
    "@contentstack/studio-core",
    "@contentstack/studio-client",
    "@contentstack/studio-messenger",
    "@contentstack/studio-message-types",
    "@contentstack/studio-registry",
    "@contentstack/studio-internal",
    "@contentstack/studio-react-components",
  ],
};

module.exports = nextConfig;
