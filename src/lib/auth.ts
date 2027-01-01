import crypto from "crypto";
import { cookies } from "next/headers";

/* Admin auth: password verified server-side against ADMIN_PASSWORD_HASH
   (scrypt: "salt:hash" hex), with a plain password allowed only in development.
   Session is an HMAC-signed, httpOnly cookie. Set ADMIN_SESSION_SECRET in production.
   Generate a hash:  node -e "const c=require('crypto');const s=c.randomBytes(16).toString('hex');console.log(s+':'+c.scryptSync(process.argv[1],s,64).toString('hex'))" 'your-password' */

const COOKIE = "unifyx_admin";
const secret = () => {
  const configured = process.env.ADMIN_SESSION_SECRET;
  if (configured) return configured;
  // Keep local development usable, but never sign production sessions with a
  // predictable fallback or a password hash.
  if (process.env.NODE_ENV !== "production") return process.env.ADMIN_PASSWORD_HASH || "dev-only-change-me";
  return "";
};

function sign(payload: string) {
  return crypto.createHmac("sha256", secret()).update(payload).digest("hex");
}
export function makeSession(email: string) {
  if (!secret()) throw new Error("ADMIN_SESSION_SECRET must be configured in production.");
  const exp = String(Date.now() + 1000 * 60 * 60 * 12); // 12h
  const payload = `${email}|${exp}`;
  return `${payload}|${sign(payload)}`;
}
export function verifySession(token?: string | null): boolean {
  if (!token) return false;
  const parts = token.split("|");
  if (parts.length !== 3) return false;
  const [email, exp, sig] = parts;
  if (!secret() || !email || !/^\d+$/.test(exp) || Number(exp) < Date.now()) return false;
  const expected = sign(`${email}|${exp}`);
  const supplied = Buffer.from(sig, "hex");
  const wanted = Buffer.from(expected, "hex");
  return supplied.length === wanted.length && crypto.timingSafeEqual(supplied, wanted);
}
export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return verifySession(store.get(COOKIE)?.value);
}
export function checkCredentials(email: string, password: string): boolean {
  if (process.env.NODE_ENV === "production" && !secret()) return false;
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@unifyx.local").toLowerCase();
  if (email.toLowerCase().trim() !== adminEmail) return false;
  const stored = process.env.ADMIN_PASSWORD_HASH || "";
  if (stored.includes(":")) {
    const [salt, hash] = stored.split(":");
    if (!salt || !/^[0-9a-f]{128}$/i.test(hash || "")) return false;
    const candidate = crypto.scryptSync(password, salt, 64);
    return crypto.timingSafeEqual(candidate, Buffer.from(hash, "hex"));
  }
  const plain = process.env.ADMIN_PASSWORD;
  if (process.env.NODE_ENV === "production" || !plain) return false;
  const a = Buffer.from(password); const b = Buffer.from(plain);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
export const ADMIN_COOKIE = COOKIE;

/* Simple in-memory rate limiter (per server instance; use Redis/Upstash in scaled prod). */
const hits = new Map<string, number[]>();
export function rateLimited(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const arr = (hits.get(key) || []).filter((t) => now - t < windowMs);
  arr.push(now);
  hits.set(key, arr);
  return arr.length > max;
}
export function clientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}
