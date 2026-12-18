/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  async rewrites() {
    // Only the Next server contacts Python. The browser uses same-origin /api.
    return [{ source: '/api/:path*', destination: `${process.env.GRILL_API_URL || 'http://127.0.0.1:8000'}/api/:path*` }]
  },
}

export default nextConfig
