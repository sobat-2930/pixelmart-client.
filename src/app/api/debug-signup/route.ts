import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";
import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const result: Record<string, unknown> = {};
  const email = `debug${Date.now()}@example.com`;

  const client = new MongoClient(process.env.MONGODB_URI ?? "", {
    serverSelectionTimeoutMS: 8000,
    family: 4,
  });

  try {
    await client.connect();
    const col = client.db(process.env.MONGODB_DB).collection("_healthcheck");
    const { insertedId } = await col.insertOne({ at: new Date() });
    await col.deleteOne({ _id: insertedId });
    result.mongoWrite = "ok";
  } catch (error) {
    result.mongoWrite = error instanceof Error ? error.message : String(error);
  }

  try {
    await auth.api.signUpEmail({
      body: {
        name: "Debug User",
        email,
        password: "Debug1234",
        image: "https://i.pravatar.cc/150?img=12",
      },
    });
    result.signUp = "ok";

    try {
      const db = client.db(process.env.MONGODB_DB);
      const user = await db.collection("user").findOne({ email });
      if (user) {
        await db.collection("account").deleteMany({ userId: { $in: [user._id, user._id.toString()] } });
        await db.collection("user").deleteOne({ _id: user._id });
      }
    } catch {
      // test user cleanup is best effort
    }
  } catch (error) {
    const e = error as { name?: string; message?: string; status?: unknown; body?: unknown; cause?: unknown };
    result.signUp = {
      name: e.name ?? null,
      message: e.message ?? String(error),
      status: e.status ?? null,
      body: e.body ?? null,
      cause: e.cause ? String(e.cause) : null,
    };
  } finally {
    await client.close().catch(() => undefined);
  }

  return NextResponse.json(result);
}