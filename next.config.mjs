/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    cpus: 1,
    staticGenerationRetryCount: 2,
    staticGenerationMaxConcurrency: 2,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.oxavyn.com' }],
        destination: 'https://oxavyn.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
