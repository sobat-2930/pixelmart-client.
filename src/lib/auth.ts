import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is not defined");

const globalForMongo = globalThis as unknown as { _mongoClient?: MongoClient };
const client =
  globalForMongo._mongoClient ??
  new MongoClient(uri, {
    serverSelectionTimeoutMS: 20000,
    connectTimeoutMS: 20000,
    family: 4,
  });
if (process.env.NODE_ENV !== "production") globalForMongo._mongoClient = client;

const db = client.db(process.env.MONGODB_DB);

const googleEnabled = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

const clean = (value?: string) => value?.trim().replace(/\/+$/, "");

// Vercel exposes the production, deployment and branch hosts, so every URL the site can be opened from is trusted.
const vercelOrigins = [
  process.env.VERCEL_PROJECT_PRODUCTION_URL,
  process.env.VERCEL_URL,
  process.env.VERCEL_BRANCH_URL,
]
  .filter((host): host is string => Boolean(host))
  .map((host) => `https://${host.trim()}`);

const trustedOrigins = Array.from(
  new Set(
    [
      clean(process.env.BETTER_AUTH_URL),
      clean(process.env.NEXT_PUBLIC_APP_URL),
      ...vercelOrigins,
      ...(process.env.TRUSTED_ORIGINS?.split(",").map((item) => clean(item)) ?? []),
      "https://pixelmart-client-beta.vercel.app",
      "http://localhost:3000",
      "http://localhost:3001",
    ].filter((origin): origin is string => Boolean(origin)),
  ),
);

export const auth = betterAuth({
  database: mongodbAdapter(db),
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: clean(process.env.BETTER_AUTH_URL),
  trustedOrigins,
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  socialProviders: googleEnabled
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID as string,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
      }
    : {},
  user: {
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "buyer", input: false },
      status: { type: "string", required: false, defaultValue: "active", input: false },
      phone: { type: "string", required: false, input: true },
      bio: { type: "string", required: false, input: true },
    },
  },
  plugins: [
    jwt({
      jwt: {
        expirationTime: "1h",
        definePayload: ({ user }) => ({
          id: user.id,
          email: user.email,
          name: user.name,
          role: (user as { role?: string }).role ?? "buyer",
        }),
      },
    }),
    nextCookies(),
  ],
});