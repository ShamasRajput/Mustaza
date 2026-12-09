import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // 90 keeps text in product screenshots sharp; photos use the default 75.
  images: { qualities: [75, 90] },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // Old Flutter-site URLs that now live elsewhere
      { source: "/services/dubai-e-invoicing", destination: "/dubai-e-invoicing", permanent: true },
      { source: "/contact/thank-you", destination: "/contact", permanent: false },
      { source: "/home", destination: "/", permanent: true },
      // The dark landing is now the home page.
      { source: "/landing-dark", destination: "/", permanent: false },
      { source: "/landing-light", destination: "/", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
