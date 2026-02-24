import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: [],
  // Évite les erreurs de résolution de modules en monorepo (webpack)
  outputFileTracingRoot: path.join(__dirname, '../../'),
};

export default nextConfig;
