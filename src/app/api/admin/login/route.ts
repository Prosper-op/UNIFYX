import { NextResponse } from "next/server";
import { checkCredentials, makeSession, rateLimited, clientIp, ADMIN_COOKIE } from "@/lib/auth";

export async function POST(req: Request) {
  if (rateLimited(`login:${clientIp(req)}`, 8, 15 * 60 * 1000)) {
    return NextResponse.json({ ok: false, error: "Too many attempts. Please wait and try again." }, { status: 429 });
  }
  const body = await req.json().catch(() => ({}));
  const email = String(body.email || ""); const password = String(body.password || "");
  if (!checkCredentials(email, password)) {
    return NextResponse.json({ ok: false, error: "Invalid email or password." }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, makeSession(email.toLowerCase()), {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 12,
    secure: process.env.NODE_ENV === "production",
  });
  return res;
}
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return res;
}
