import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { setEnquiryStatus, deleteEnquiry, upsertProject, deleteProject } from "@/lib/db";

const STATUSES = ["New", "Contacted", "In discussion", "Proposal sent", "Won", "Closed"];

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const action = String(body.action || "");

  if (action === "enquiry-status") {
    if (!STATUSES.includes(body.status)) return NextResponse.json({ ok: false, error: "Invalid status" }, { status: 422 });
    await setEnquiryStatus(Number(body.id), body.status);
    return NextResponse.json({ ok: true });
  }
  if (action === "enquiry-delete") { await deleteEnquiry(Number(body.id)); return NextResponse.json({ ok: true }); }
  if (action === "project-delete") { await deleteProject(Number(body.id)); return NextResponse.json({ ok: true }); }
  if (action === "project-save") {
    const list = (v: unknown) => Array.isArray(v) ? v.map(String).map((s) => s.trim()).filter(Boolean) : [];
    const slug = String(body.slug || "").toLowerCase().trim().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-");
    if (!slug || !String(body.name || "").trim()) return NextResponse.json({ ok: false, error: "Project name and slug are required." }, { status: 422 });
    await upsertProject({
      id: body.id ? Number(body.id) : null, slug,
      name: String(body.name).trim().slice(0, 160), subtitle: String(body.subtitle || "").slice(0, 200),
      industry: String(body.industry || "").slice(0, 120),
      kind: body.kind === "Demonstration system" ? "Demonstration system" : "UNIFYX-built system",
      problem: String(body.problem || "").slice(0, 4000), solution: String(body.solution || "").slice(0, 4000),
      modules: JSON.stringify(list(body.modules)), stack: JSON.stringify(list(body.stack)), outcomes: JSON.stringify(list(body.outcomes)),
      accent: /^#[0-9a-fA-F]{6}$/.test(String(body.accent)) ? body.accent : "#E8B86D",
      preview: ["fuel", "farm", "desk"].includes(String(body.preview)) ? body.preview : "fuel",
      published: body.published === false || body.published === "0" ? 0 : 1,
    });
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ ok: false, error: "Unknown action" }, { status: 400 });
}
