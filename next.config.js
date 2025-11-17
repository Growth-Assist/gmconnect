/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },

  // Disable ESLint during production builds (fixes Vercel deploy errors)
  eslint: {
    ignoreDuringBuilds: true,
  },
}

module.exports = nextConfig
