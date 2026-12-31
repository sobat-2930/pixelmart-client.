import { NextResponse } from "next/server";

export function GET(request: Request) {
  return NextResponse.json({
    host: request.headers.get("host"),
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL ?? null,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL ?? null,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL ?? null,
    TRUSTED_ORIGINS: process.env.TRUSTED_ORIGINS ?? null,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL ?? null,
    VERCEL_URL: process.env.VERCEL_URL ?? null,
    VERCEL_BRANCH_URL: process.env.VERCEL_BRANCH_URL ?? null,
  });
}