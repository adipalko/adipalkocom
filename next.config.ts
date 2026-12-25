import type { NextConfig } from "next";

// Bites (restaurant list) is a separate Vercel project, served here under /bites
const BITES_ORIGIN = "https://bites-sooty.vercel.app";
// The family tree is a separate, password-protected Vercel project, served here under /familytree
const FAMILYTREE_ORIGIN = "https://familytree-peach-one.vercel.app";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: '/bites', destination: `${BITES_ORIGIN}/bites` },
      { source: '/bites/:path*', destination: `${BITES_ORIGIN}/bites/:path*` },
      { source: '/familytree', destination: `${FAMILYTREE_ORIGIN}/familytree` },
      { source: '/familytree/:path*', destination: `${FAMILYTREE_ORIGIN}/familytree/:path*` },
    ];
  },
  async redirects() {
    return [
      {
        source: '/movie-jar',
        destination: 'https://moviejar.adipalko.com',
        permanent: false,
      },
      {
        source: '/hatraot',
        destination: 'https://hatraot.adipalko.com',
        permanent: false,
      },
      {
        source: '/finance-tracker',
        destination: 'https://financialtracker.adipalko.com',
        permanent: false,
      },
      {
        source: '/feedback-app',
        destination: 'https://feedback-app.adipalko.com',
        permanent: false,
      },
      {
        source: '/storycraft',
        destination: 'https://storycraft.adipalko.com',
        permanent: false,
      },
      {
        source: '/yogacurator',
        destination: 'https://yogacurator.adipalko.com',
        permanent: false,
      },
      {
        source: '/little-detectives',
        destination: 'https://little-detectives.vercel.app',
        permanent: false,
      },
      {
        source: '/asinguard',
        destination: 'https://www.getasinguard.com',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;