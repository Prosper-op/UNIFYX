"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Enquiry, ProjectRow } from "@/lib/db";
import { Icon } from "@/components/ui";

const STATUSES = ["New", "Contacted", "In discussion", "Proposal sent", "Won", "Closed"];
type Analytics = {
  totalViews: number; totalEnquiries: number; newEnquiries: number; views7d: number;
  topPages: unknown[]; byStatus: unknown[]; byService: unknown[];
};
const asRows = (v: unknown[]) => v.map((r) => r as Record<string, unknown>);

async function act(body: Record<string, unknown>) {
  const res = await fetch("/api/admin/actions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return res.ok;
}
const lines = (v: string) => { try { const a = JSON.parse(v); return Array.isArray(a) ? a.join("\n") : ""; } catch { return ""; } };
const splitLines = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean);

export default function AdminPanel({ enquiries, projects, analytics }: { enquiries: Enquiry[]; projects: ProjectRow[]; analytics: Analytics }) {
  const router = useRouter();
  const [tab, setTab] = useState<"enquiries" | "projects" | "analytics">("enquiries");
  const [msg, setMsg] = useState("");
  const [editing, setEditing] = useState<ProjectRow | "new" | null>(null);

  async function logout() { await fetch("/api/admin/login", { method: "DELETE" }); router.push("/admin/login"); router.refresh(); }
  async function flash(text: string) { setMsg(text); setTimeout(() => setMsg(""), 3500); router.refresh(); }

  async function saveProject(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget); const g = (k: string) => String(f.get(k) || "");
    const ok = await act({
      action: "project-save", id: editing !== "new" && editing ? editing.id : null,
      slug: g("slug"), name: g("name"), subtitle: g("subtitle"), industry: g("industry"), kind: g("kind"),
      problem: g("problem"), solution: g("solution"), accent: g("accent") || "#E8B86D", preview: g("preview"),
      published: g("published") === "1",
      modules: splitLines(g("modules")), stack: splitLines(g("stack")), outcomes: splitLines(g("outcomes")),
    });
    if (ok) { setEditing(null); flash("Project saved. It is now live on the public portfolio (if published)."); } else flash("Could not save — check name and slug.");
  }

  const tabs = [["enquiries", `Enquiries (${enquiries.length})`], ["projects", `Portfolio (${projects.length})`], ["analytics", "Analytics"]] as const;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow">UNIFYX Administration</p>
          <h1 className="mt-1 font-display text-3xl font-extrabold">Dashboard</h1>
        </div>
        <div className="flex gap-2">
          <Link href="/" className="btn-secondary !px-4 !py-2.5 text-sm">View Website</Link>
          <button type="button" onClick={logout} className="btn-secondary !px-4 !py-2.5 text-sm">Sign Out</button>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[["Total enquiries", analytics.totalEnquiries], ["New enquiries", analytics.newEnquiries], ["Page views (all time)", analytics.totalViews], ["Page views (7 days)", analytics.views7d]].map(([l, v]) => (
          <div key={l as string} className="card p-5"><p className="text-xs font-semibold uppercase tracking-wide text-muted">{l}</p><p className="mt-1.5 font-display text-3xl font-extrabold text-cyanx">{v}</p></div>
        ))}
      </div>

      {msg ? <div role="status" className="mt-5 rounded-xl border border-emerald-400/40 bg-emerald-400/[0.07] px-4 py-3 text-sm text-emerald-200">{msg}</div> : null}

      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Admin sections">
        {tabs.map(([k, label]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => { setTab(k); setEditing(null); }}
            className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition ${tab === k ? "bg-brand text-white" : "border border-line bg-white/[0.03] text-slate-300 hover:text-white"}`}>{label}</button>
        ))}
      </div>

      {tab === "enquiries" && (
        <section className="mt-6 space-y-4" aria-label="Enquiries">
          {enquiries.length === 0 ? <p className="card p-8 text-center text-muted">No enquiries yet. Submissions from the <Link href="/contact" className="text-cyanx underline">contact page</Link> will appear here.</p> : null}
          {enquiries.map((e) => (
            <article key={e.id} className="card p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold">{e.full_name} {e.company ? <span className="text-muted">· {e.company}</span> : null}</h2>
                  <p className="mt-1 text-[13px] text-slate-400">
                    <a href={`mailto:${e.email}`} className="hover:text-cyanx">{e.email}</a> · <a href={`tel:${e.phone}`} className="hover:text-cyanx">{e.phone}</a>
                    {e.location ? ` · ${e.location}` : ""} · {new Date(e.created_at + "Z").toLocaleString("en-GB")}
                  </p>
                </div>
                <span className={`chip ${e.status === "New" ? "!border-cyanx/50 !text-cyanx" : ""}`}>{e.status}</span>
              </div>
              <dl className="mt-4 grid gap-3 text-[14px] sm:grid-cols-3">
                <div><dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Service</dt><dd className="mt-0.5">{e.service}</dd></div>
                <div><dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Industry</dt><dd className="mt-0.5">{e.industry || "—"}</dd></div>
                <div><dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Budget · prefers</dt><dd className="mt-0.5">{e.budget || "—"} · {e.contact_method}</dd></div>
              </dl>
              <p className="mt-4 whitespace-pre-wrap rounded-xl border border-line bg-navy-850 px-4 py-3.5 text-[14.5px] leading-relaxed text-slate-200">{e.challenge}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <label className="text-sm text-muted" htmlFor={`status-${e.id}`}>Status</label>
                <select id={`status-${e.id}`} defaultValue={e.status} className="input !w-auto !py-2 text-sm"
                  onChange={async (ev) => { if (await act({ action: "enquiry-status", id: e.id, status: ev.target.value })) flash(`Enquiry #${e.id} marked “${ev.target.value}”.`); }}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <a href={`mailto:${e.email}?subject=${encodeURIComponent(`Re: your UNIFYX enquiry — ${e.service}`)}`} className="btn-ghost ml-auto">Reply by email <Icon name="arrow" size={14} /></a>
                <button type="button" className="text-sm font-semibold text-red-300 hover:text-red-200"
                  onClick={async () => { if (confirm(`Delete enquiry #${e.id} from ${e.full_name}? This cannot be undone.`)) { await act({ action: "enquiry-delete", id: e.id }); flash("Enquiry deleted."); } }}>Delete</button>
              </div>
            </article>
          ))}
        </section>
      )}

      {tab === "projects" && (
        <section className="mt-6" aria-label="Portfolio management">
          {editing ? (
            <form onSubmit={saveProject} className="card space-y-5 p-7">
              <h2 className="font-display text-xl font-bold">{editing === "new" ? "Add project" : `Edit: ${editing.name}`}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className="label" htmlFor="p-name">Project name *</label><input id="p-name" name="name" required className="input" defaultValue={editing !== "new" ? editing.name : ""} /></div>
                <div><label className="label" htmlFor="p-slug">Slug (URL) *</label><input id="p-slug" name="slug" required className="input" defaultValue={editing !== "new" ? editing.slug : ""} placeholder="my-project" /></div>
                <div><label className="label" htmlFor="p-sub">Subtitle</label><input id="p-sub" name="subtitle" className="input" defaultValue={editing !== "new" ? editing.subtitle : ""} /></div>
                <div><label className="label" htmlFor="p-ind">Industry</label><input id="p-ind" name="industry" className="input" defaultValue={editing !== "new" ? editing.industry : ""} /></div>
                <div><label className="label" htmlFor="p-kind">Project type</label>
                  <select id="p-kind" name="kind" className="input" defaultValue={editing !== "new" ? editing.kind : "UNIFYX-built system"}>
                    <option>UNIFYX-built system</option><option>Demonstration system</option>
                  </select></div>
                <div><label className="label" htmlFor="p-prev">Preview style (dashboard visual)</label>
                  <select id="p-prev" name="preview" className="input" defaultValue={editing !== "new" ? editing.preview : "fuel"}>
                    <option value="fuel">Fuel dashboard</option><option value="farm">Farm dashboard</option><option value="desk">Service-desk pipeline</option>
                  </select></div>
                <div><label className="label" htmlFor="p-acc">Accent colour</label><input id="p-acc" name="accent" className="input" defaultValue={editing !== "new" ? editing.accent : "#E8B86D"} /></div>
                <div><label className="label" htmlFor="p-pub">Visibility</label>
                  <select id="p-pub" name="published" className="input" defaultValue={editing !== "new" && editing.published ? "1" : "0"}>
                    <option value="1">Published</option><option value="0">Hidden (draft)</option>
                  </select></div>
              </div>
              <div><label className="label" htmlFor="p-prob">Business challenge</label><textarea id="p-prob" name="problem" rows={4} className="input" defaultValue={editing !== "new" ? editing.problem : ""} /></div>
              <div><label className="label" htmlFor="p-sol">Proposed solution</label><textarea id="p-sol" name="solution" rows={4} className="input" defaultValue={editing !== "new" ? editing.solution : ""} /></div>
              <div className="grid gap-4 md:grid-cols-3">
                <div><label className="label" htmlFor="p-mod">Modules (one per line)</label><textarea id="p-mod" name="modules" rows={6} className="input" defaultValue={editing !== "new" ? lines(editing.modules) : ""} /></div>
                <div><label className="label" htmlFor="p-stk">Tech stack (one per line)</label><textarea id="p-stk" name="stack" rows={6} className="input" defaultValue={editing !== "new" ? lines(editing.stack) : ""} /></div>
                <div><label className="label" htmlFor="p-out">Key outcomes (one per line)</label><textarea id="p-out" name="outcomes" rows={6} className="input" defaultValue={editing !== "new" ? lines(editing.outcomes) : ""} /></div>
              </div>
              <p className="text-xs text-slate-500">Screenshots: replace a project&apos;s preview by choosing its dashboard style above, or drop real screenshot files into <code className="text-slate-300">public/work/</code> and reference them in a future release — the preview component is the honest placeholder until genuine captures are supplied.</p>
              <div className="flex gap-3">
                <button type="submit" className="btn-primary">Save Project</button>
                <button type="button" onClick={() => setEditing(null)} className="btn-secondary">Cancel</button>
              </div>
            </form>
          ) : (
            <>
              <button type="button" onClick={() => setEditing("new")} className="btn-primary mb-5">+ Add Project</button>
              <div className="space-y-4">
                {projects.map((p) => (
                  <article key={p.id} className="card flex flex-wrap items-center gap-4 p-5">
                    <div className="min-w-[200px] flex-1">
                      <h3 className="font-display font-bold">{p.name} <span className={`chip ml-1 ${p.published ? "!border-emerald-400/40 !text-emerald-300" : "!border-amber-400/40 !text-amber-300"}`}>{p.published ? "Published" : "Draft"}</span></h3>
                      <p className="text-sm text-muted">{p.subtitle} · {p.industry} · {p.kind}</p>
                      <p className="text-xs text-slate-500">/work/{p.slug}</p>
                    </div>
                    <Link href={`/work/${p.slug}`} className="btn-ghost">View</Link>
                    <button type="button" onClick={() => setEditing(p)} className="btn-secondary !px-4 !py-2 text-sm">Edit</button>
                    <button type="button" className="text-sm font-semibold text-red-300 hover:text-red-200"
                      onClick={async () => { if (confirm(`Delete project ${p.name}?`)) { await act({ action: "project-delete", id: p.id }); flash("Project deleted."); } }}>Delete</button>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {tab === "analytics" && (
        <section className="mt-6 grid gap-5 lg:grid-cols-3" aria-label="Website analytics">
          <div className="card p-6">
            <h2 className="font-display font-bold">Top pages</h2>
            {asRows(analytics.topPages).length === 0 ? <p className="mt-3 text-sm text-muted">No page views recorded yet.</p> : (
              <ul className="mt-4 space-y-2.5">{asRows(analytics.topPages).map((r, i) => <li key={i} className="flex justify-between text-sm"><span className="text-slate-300">{String(r.path)}</span><b>{String(r.c)}</b></li>)}</ul>
            )}
          </div>
          <div className="card p-6">
            <h2 className="font-display font-bold">Enquiries by status</h2>
            {asRows(analytics.byStatus).length === 0 ? <p className="mt-3 text-sm text-muted">No enquiries yet.</p> : (
              <ul className="mt-4 space-y-2.5">{asRows(analytics.byStatus).map((r, i) => <li key={i} className="flex justify-between text-sm"><span className="text-slate-300">{String(r.status)}</span><b>{String(r.c)}</b></li>)}</ul>
            )}
          </div>
          <div className="card p-6">
            <h2 className="font-display font-bold">Enquiries by service</h2>
            {asRows(analytics.byService).length === 0 ? <p className="mt-3 text-sm text-muted">No enquiries yet.</p> : (
              <ul className="mt-4 space-y-2.5">{asRows(analytics.byService).map((r, i) => <li key={i} className="flex justify-between text-sm"><span className="text-slate-300">{String(r.service)}</span><b>{String(r.c)}</b></li>)}</ul>
            )}
          </div>
          <p className="text-xs leading-relaxed text-slate-500 lg:col-span-3">Analytics are first-party and aggregate-only (page path + counts). No third-party trackers, no cross-site profiling. For production scale, connect a dedicated analytics provider server-side.</p>
        </section>
      )}
    </div>
  );
}
