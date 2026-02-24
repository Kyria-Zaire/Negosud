import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  // Préfixe des assets (vide en dev/local, configurable en prod pour CDN)
  assetPrefix: process.env.ASSET_PREFIX || '',
  transpilePackages: ['@stive/ui', '@stive/api-client'],
  // Monorepo : tracer les dépendances depuis la racine pour le standalone
  outputFileTracingRoot: path.join(__dirname, '../../'),
};

export default nextConfig;
