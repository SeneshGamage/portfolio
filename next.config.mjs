/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: { inlineCss: true },
    async headers() {
      return [{
        source: "/dashboard/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      }];
    },
  };
  export default nextConfig;