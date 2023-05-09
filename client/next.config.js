/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
}

module.exports = {
  transpilePackages: ['vis-network', 'vis-timeline/standalone'],
}
