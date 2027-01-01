import { NextResponse } from "next/server";
import { createEnquiry } from "@/lib/db";
import { rateLimited, clientIp } from "@/lib/auth";
import { SERVICE_OPTIONS, BUDGET_OPTIONS, CONTACT_METHODS } from "@/lib/data";

const clean = (v: unknown, max = 500) => String(v ?? "").trim().slice(0, max);

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (rateLimited(`enquiry:${ip}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json({ ok: false, error: "Too many submissions. Please wait a few minutes and try again." }, { status: 429 });
  }
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }

  // Honeypot: real users never fill this field.
  if (clean(body.company_website)) return NextResponse.json({ ok: true });

  const e = {
    full_name: clean(body.fullName, 120), company: clean(body.company, 160),
    email: clean(body.email, 160), phone: clean(body.phone, 40),
    location: clean(body.location, 120), industry: clean(body.industry, 120),
    service: clean(body.service, 120), challenge: clean(body.challenge, 4000),
    budget: clean(body.budget, 80), contact_method: clean(body.contactMethod, 40),
  };
  const errors: string[] = [];
  if (e.full_name.length < 2) errors.push("Please enter your full name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email)) errors.push("Please enter a valid email address.");
  if (e.phone.replace(/\D/g, "").length < 7) errors.push("Please enter a valid phone number (include country code if outside Zimbabwe).");
  if (!SERVICE_OPTIONS.includes(e.service)) errors.push("Please select the service you require.");
  if (e.challenge.length < 20) errors.push("Please briefly describe your business challenge (at least a sentence or two).");
  if (e.budget && !BUDGET_OPTIONS.includes(e.budget)) e.budget = BUDGET_OPTIONS[5];
  if (e.contact_method && !CONTACT_METHODS.includes(e.contact_method)) e.contact_method = "Email";
  if (errors.length) return NextResponse.json({ ok: false, error: errors.join(" "), errors }, { status: 422 });

  let id: number;
  try {
    id = await createEnquiry(e);
  } catch (error) {
    console.error("Enquiry storage is unavailable", error);
    return NextResponse.json(
      { ok: false, error: "The enquiry service is temporarily unavailable. Please try again in a few minutes." },
      { status: 503 },
    );
  }

  // Optional notification webhook (Slack/Discord/email bridge configured by the administrator).
  const hook = process.env.NOTIFY_WEBHOOK_URL;
  if (hook) {
    fetch(hook, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: `New UNIFYX enquiry #${id}: ${e.full_name} (${e.company || "—"}) — ${e.service}` }),
    }).catch(() => undefined);
  }
  return NextResponse.json({ ok: true, id });
}
