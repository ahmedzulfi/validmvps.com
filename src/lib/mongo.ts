import { MongoClient, type Db } from "mongodb";

// Shared, pooled MongoDB connection for server-rendered API routes.
let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

export async function getDb(): Promise<Db> {
  if (cachedClient && cachedDb) return cachedDb;

  const uri = import.meta.env.MONGODB_URI || process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not defined.");

  const client = new MongoClient(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
  });
  await client.connect();

  cachedClient = client;
  cachedDb = client.db("validmvps_db");
  return cachedDb;
}

// In-memory sliding-window rate limiter (per serverless instance).
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, max = 5, windowMs = 60_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);

  if (hits.size > 1000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= windowMs)) hits.delete(k);
    }
  }
  return false;
}

export function clientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown-client"
  );
}
