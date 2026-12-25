import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The journal used to be photos only, at /photos.
  redirects: () => [{ source: "/photos", destination: "/journal", permanent: true }],
};

export default nextConfig;
