import type { NextConfig } from 'next';
import { withSentryConfig } from '@sentry/nextjs';

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  // ImageResponse dynamically imports this renderer; Turbopack omits it from the route trace.
  outputFileTracingIncludes: {
    '/api/og/volunteer': ['./node_modules/next/dist/compiled/@vercel/og/**/*'],
  },
  async redirects() {
    // Temporary redirects keep existing landing links and bookmarks usable.
    return [
      '/admin/dashboard', '/admin/assignments/:path*', '/admin/events/:path*',
      '/admin/hackathon/:path*', '/admin/opportunities/:path*', '/admin/quests/:path*',
      '/events/:path*', '/opportunities/:path*', '/quests/:path*',
      '/quiz/:path*', '/onboarding/quiz/:path*', '/hackathon/:path*',
      '/countdown', '/tasks/:path*', '/leaderboard/:path*', '/projects/:path*', '/jobs/:path*',
    ].map((source) => ({ source, destination: '/dashboard', permanent: false }));
  },
  async rewrites() {
    // The team image maker (SEES-Tech-Hub/volunteer-card) is a static site on Cloudflare Pages,
    // built with basePath '/card'. Proxy it so it lives at tech.seesunilag.com/card.
    const cardOrigin = 'https://volunteer-card.pages.dev';
    return [
      { source: '/card', destination: `${cardOrigin}/card/` },
      { source: '/card/:path*', destination: `${cardOrigin}/card/:path*` },
    ];
  },
};

export default withSentryConfig(nextConfig, {
  org: 'sees-tech-hub',
  project: 'javascript-nextjs',
  silent: !process.env.CI,
  widenClientFileUpload: true,
  tunnelRoute: '/monitoring',
});
