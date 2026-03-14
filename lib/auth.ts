/**
 * Auth helpers using Web Crypto API.
 * Works in both Next.js Middleware (Edge runtime) and Server Actions (Node runtime).
 */

const COOKIE_NAME = "admin_session";
const COOKIE_MAX_AGE = 60 * 60 * 8; // 8 hours

/** Derive a deterministic session token from the secret using HMAC-SHA256 */
async function deriveToken(secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode("admin-authenticated-v1")
  );
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function createSessionToken(): Promise<string> {
  const secret = process.env.ADMIN_SESSION_SECRET!;
  return deriveToken(secret);
}

export async function verifySessionToken(token: string): Promise<boolean> {
  const expected = await createSessionToken();
  return token === expected;
}

export { COOKIE_NAME, COOKIE_MAX_AGE };
