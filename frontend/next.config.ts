import type { NextConfig } from "next";
import path from "node:path";

const backendUrl = process.env.BACKEND_URL || "http://localhost:4000";

const nextConfig: NextConfig = {
  // Standalone output produces a minimal, self-contained server bundle —
  // ideal for a small Docker image (ECS/Fargate/App Runner on AWS). Only
  // set when explicitly building for Docker (see frontend/Dockerfile) —
  // Vercel has its own serverless build pipeline and doesn't want this.
  ...(process.env.DOCKER_BUILD ? { output: "standalone" as const } : {}),
  // Only needed for the Docker build: this is an npm workspace (root
  // node_modules), so tracing needs to look one level up from frontend/ to
  // find hoisted dependencies. On Vercel, Root Directory is already set to
  // frontend/, and pointing tracing outside that directory breaks the
  // build — so leave this unset there and let Vercel use its own
  // monorepo-aware default.
  ...(process.env.DOCKER_BUILD ? { outputFileTracingRoot: path.join(__dirname, "..") } : {}),
  // Proxies browser calls to `/api/*` through to the Express backend so the
  // frontend never has to deal with CORS, and production only needs
  // BACKEND_URL pointed at the deployed API (ECS/Lambda/etc).
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
