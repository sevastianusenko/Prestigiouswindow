import type { NextConfig } from "next";

// No script-src CSP: Next.js injects inline scripts (hydration data, the
// beforeInteractive animation flag) and a nonce setup isn't worth it for a
// static marketing site. frame-ancestors alone blocks clickjacking.
const securityHeaders = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  // The quote form sends up to four browser-compressed photos (about 700 KB
  // each). Vercel caps a request at 4.5 MB, so this stays under it.
  experimental: {
    serverActions: { bodySizeLimit: "4mb" },
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
