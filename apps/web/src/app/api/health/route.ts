import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    service: "NovaMart E-Commerce Storefront API",
    version: "1.0.0",
    architecture: {
      monorepo: "Turborepo + pnpm",
      storefront: "Next.js 15 (App Router)",
      databaseRelational: "PostgreSQL (configured in docker-compose.yml)",
      databaseDocument: "MongoDB (configured in docker-compose.yml)",
      cache: "Redis (configured in docker-compose.yml)",
    },
  });
}
