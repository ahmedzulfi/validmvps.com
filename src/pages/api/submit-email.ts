import type { APIRoute } from "astro";
import { MongoClient } from "mongodb";

// Process server-side at runtime on Vercel
export const prerender = false;

// Connection pooling
let cachedClient: MongoClient | null = null;
let cachedDb: any = null;

function getMongoUri(): string | undefined {
  return import.meta.env.MONGODB_URI || process.env.MONGODB_URI;
}

async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  const uri = getMongoUri();
  if (!uri) {
    throw new Error("MONGODB_URI is not defined.");
  }

  const client = new MongoClient(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
  });

  await client.connect();
  const db = client.db("validmvps_db");

  cachedClient = client;
  cachedDb = db;
  return { client, db };
}

// In-memory sliding window rate limiter
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) || [];
  const validTimestamps = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (validTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitMap.set(ip, validTimestamps);
    return true;
  }

  validTimestamps.push(now);
  rateLimitMap.set(ip, validTimestamps);

  // Periodic cleanup
  if (rateLimitMap.size > 1000) {
    for (const [k, v] of rateLimitMap.entries()) {
      if (v.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) {
        rateLimitMap.delete(k);
      }
    }
  }

  return false;
}

const JSON_HEADERS = {
  "Content-Type": "application/json",
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

export const POST: APIRoute = async ({ request }) => {
  try {
    // 1. Rate limiting by IP
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown-client";

    if (isRateLimited(clientIp)) {
      return new Response(
        JSON.stringify({ success: false, error: "Too many requests. Please try again in a minute." }),
        { status: 429, headers: JSON_HEADERS }
      );
    }

    // 2. Parse & validate request body
    let body: any;
    try {
      body = await request.json();
    } catch {
      return new Response(
        JSON.stringify({ success: false, error: "Invalid JSON request payload" }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    const { email, source, website, hp } = body || {};

    // Anti-bot honeypot: silently ignore if bot filled hidden field
    if (website || hp) {
      return new Response(
        JSON.stringify({ success: true, message: "Subscription received" }),
        { status: 200, headers: JSON_HEADERS }
      );
    }

    // Email format and length validation
    if (!email || typeof email !== "string") {
      return new Response(
        JSON.stringify({ success: false, error: "Email is required" }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    const sanitizedEmail = email.toLowerCase().trim();
    if (sanitizedEmail.length < 5 || sanitizedEmail.length > 254) {
      return new Response(
        JSON.stringify({ success: false, error: "Email address length is invalid" }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
    if (!emailRegex.test(sanitizedEmail)) {
      return new Response(
        JSON.stringify({ success: false, error: "Please enter a valid email address" }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    // Source sanitization
    const sanitizedSource =
      typeof source === "string" ? source.slice(0, 100).replace(/[^\w-]/g, "") : "guide-gated-page";

    // 3. Save to MongoDB
    const { db } = await connectToDatabase();
    const collection = db.collection("guide_subscribers");

    const result = await collection.updateOne(
      { email: sanitizedEmail },
      {
        $setOnInsert: {
          email: sanitizedEmail,
          createdAt: new Date(),
          source: sanitizedSource,
        },
      },
      { upsert: true }
    );

    return new Response(
      JSON.stringify({
        success: true,
        message: "Email saved successfully",
        upsertedCount: result.upsertedCount,
      }),
      { status: 200, headers: JSON_HEADERS }
    );
  } catch (error: any) {
    // Log server-side only; never leak database or cluster credentials to client
    console.error("API /api/submit-email error:", error?.message || error);
    return new Response(
      JSON.stringify({
        success: false,
        error: "Unable to save email at this time. Please contact us directly at ahmedzulfiqar.dev@gmail.com",
      }),
      { status: 500, headers: JSON_HEADERS }
    );
  }
};

export const ALL: APIRoute = async () => {
  return new Response(
    JSON.stringify({ success: false, error: "Method not allowed" }),
    { status: 405, headers: JSON_HEADERS }
  );
};
