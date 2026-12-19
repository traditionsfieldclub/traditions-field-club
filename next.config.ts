import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { qualities: [75, 90] },
  async redirects() {
    return [
      { source: "/app", destination: "/app/index.html", permanent: false },
      // Short link printed as a QR code on the Long Range TargetTag clay cards.
      // Temporary (307) on purpose so browsers do not cache it: the destination
      // may later change to a landing page with a "Buy more clays" button.
      // /card/ is normalised to /card by Next.js before this rule runs.
      { source: "/card", destination: "/app/#scorecard", permanent: false },
    ];
  },
};

export default nextConfig;
