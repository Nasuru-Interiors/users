const isDev = process.env.NODE_ENV !== 'production';

// The public site fetches content server-side, so the browser only needs to
// talk to itself and load Cloudinary images. Keep the CSP tight.
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  // Google Maps embed in the homepage showroom section.
  "frame-src https://www.google.com https://maps.google.com https://www.youtube-nocookie.com https://player.vimeo.com",
  "img-src 'self' https://res.cloudinary.com https://www.google-analytics.com data: blob:",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${isDev ? " 'unsafe-eval'" : ''}`,
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com",
  'upgrade-insecure-requests',
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  // Tree-shake per-icon so only the lucide icons actually used ship to the
  // client, trimming unused JavaScript and main-thread parse/compile (TBT).
  experimental: { optimizePackageImports: ['lucide-react'] },
  images: {
    // Optimize via Cloudinary's CDN instead of Vercel's image pipeline.
    loader: 'custom',
    loaderFile: './src/lib/cloudinaryLoader.ts',
    // Add 1280/1440/1600 between Next's default 1200 and 1920 so common laptop screens get a
    // right-sized full-width image instead of jumping to 1920px (the hero was 604 KB at 1920).
    deviceSizes: [640, 750, 828, 1080, 1280, 1440, 1600, 1920, 2048],
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
