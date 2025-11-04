import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // via.placeholder.com 이미지 호스트 허용
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

export default nextConfig