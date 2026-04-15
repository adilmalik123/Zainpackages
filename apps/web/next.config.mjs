import path from 'node:path';

const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve('./src'),
      'react-router-dom': path.resolve('./src/compat/react-router-dom.js'),
      'react-helmet': path.resolve('./src/compat/react-helmet.js'),
    };

    return config;
  },
};

export default nextConfig;
