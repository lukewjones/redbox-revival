import type { NextConfig } from 'next';

// One static page, built to files. No server, no image optimisation.
const config: NextConfig = {
  output: 'export',
  reactStrictMode: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  // This folder sits inside another project with its own lockfile; pin the root here.
  turbopack: { root: process.cwd() },
};

export default config;
