import type { NextConfig } from "next";

// Every page is per-user and reads the session cookie, so pages render on request (no Cache Components).
// PGlite is only loaded by `next dev` without DATABASE_URL (see lib/db.ts).
const nextConfig: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite"],
  // Restoring a backup uploads the whole file; Vercel caps a request at 4.5MB anyway.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
};

export default nextConfig;
