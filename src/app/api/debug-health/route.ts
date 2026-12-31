import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";

export const dynamic = "force-dynamic";

async function check<T>(fn: () => Promise<T>) {
  try {
    return { ok: true as const, value: await fn() };
  } catch (error) {
    return { ok: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function GET() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "";

  const env = {
    MONGODB_URI_set: Boolean(process.env.MONGODB_URI),
    MONGODB_URI_scheme: process.env.MONGODB_URI?.split("://")[0] ?? null,
    MONGODB_DB: process.env.MONGODB_DB ?? null,
    BETTER_AUTH_SECRET_set: Boolean(process.env.BETTER_AUTH_SECRET),
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL ?? null,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL ?? null,
    NEXT_PUBLIC_API_URL: apiUrl || null,
  };

  const mongo = await check(async () => {
    const client = new MongoClient(process.env.MONGODB_URI ?? "", {
      serverSelectionTimeoutMS: 8000,
      family: 4,
    });
    try {
      await client.connect();
      await client.db(process.env.MONGODB_DB).command({ ping: 1 });
      return "connected";
    } finally {
      await client.close().catch(() => undefined);
    }
  });

  const api = await check(async () => {
    const res = await fetch(`${apiUrl.replace(/\/+$/, "")}/api/health`, { cache: "no-store" });
    return `${res.status} ${(await res.text()).slice(0, 120)}`;
  });

  return NextResponse.json({ env, mongo, api });
}