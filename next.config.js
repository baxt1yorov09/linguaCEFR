const path = require('path');

/** @type {import('next').NextConfig} */
module.exports = {
  experimental: {
    turbopack: {
      root: path.resolve(__dirname),
    },
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:8000/api/:path*', // proxy to backend
      },
    ]
  },
}