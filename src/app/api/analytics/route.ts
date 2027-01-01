import { NextResponse } from "next/server";
import { recordPageview } from "@/lib/db";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const pathname = String(body.path || "/");
  if (pathname.startsWith("/admin") || pathname.startsWith("/api")) return NextResponse.json({ ok: true });
  await recordPageview(pathname, String(body.referrer || ""), req.headers.get("user-agent") || "");
  return NextResponse.json({ ok: true });
}
