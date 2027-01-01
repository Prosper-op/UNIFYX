/* Server-only data layer.
   Default backend: local SQLite (Node built-in node:sqlite) — zero external dependencies,
   ideal for self-hosting / demonstrating. For production serverless deployment, migrate to
   Supabase/PostgreSQL using supabase/schema.sql (same table shapes). Never expose DB
   credentials in frontend code; this module only runs on the server. */
import path from "path";
import fs from "fs";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { DatabaseSync } = require("node:sqlite");

export interface Enquiry {
  id: number; full_name: string; company: string; email: string; phone: string;
  location: string; industry: string; service: string; challenge: string;
  budget: string; contact_method: string; status: string; created_at: string; source: string;
}
export interface ProjectRow {
  id: number; slug: string; name: string; subtitle: string; industry: string; kind: string;
  problem: string; solution: string; modules: string; stack: string; outcomes: string;
  accent: string; preview: string; published: number; created_at: string;
}

type DB = InstanceType<typeof DatabaseSync>;
let db: DB | null = null;
let remoteDb: SupabaseClient | null = null;

function useSupabase() {
  return process.env.DATABASE_BACKEND === "supabase";
}

function requirePersistentDatabaseForProductionWrites() {
  if (process.env.NODE_ENV === "production" && !useSupabase()) {
    throw new Error("Production database is not configured; refusing to write to ephemeral serverless storage.");
  }
}

function getSupabase() {
  if (remoteDb) return remoteDb;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase production database is not configured.");
  remoteDb = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
  return remoteDb;
}

function projectFromRemote(row: Record<string, unknown>): ProjectRow {
  const json = (value: unknown) => typeof value === "string" ? value : JSON.stringify(value ?? []);
  return {
    ...(row as unknown as ProjectRow),
    modules: json(row.modules), stack: json(row.stack), outcomes: json(row.outcomes),
    published: row.published ? 1 : 0,
  };
}

function projectToRemote(p: Record<string, unknown>) {
  const list = (value: unknown) => {
    if (Array.isArray(value)) return value.map(String);
    if (typeof value === "string") {
      try { const parsed: unknown = JSON.parse(value); return Array.isArray(parsed) ? parsed.map(String) : []; } catch { return []; }
    }
    return [];
  };
  return {
    slug: p.slug, name: p.name, subtitle: p.subtitle, industry: p.industry, kind: p.kind,
    problem: p.problem, solution: p.solution, modules: list(p.modules), stack: list(p.stack), outcomes: list(p.outcomes),
    accent: p.accent, preview: p.preview, published: p.published === true || p.published === 1 || p.published === "1",
  };
}

export function getDb(): DB {
  if (db) return db;
  // Vercel's project directory is read-only; /tmp is available for short-lived
  // demo reads. Production mutations are rejected unless Supabase is configured.
  const defaultPath = process.env.NODE_ENV === "production"
    ? path.join("/tmp", "unifyx.db")
    : path.join(process.cwd(), "data", "unifyx.db");
  const file = process.env.DATABASE_PATH || defaultPath;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  db = new DatabaseSync(file);
  (db as DB).exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT, full_name TEXT NOT NULL, company TEXT DEFAULT '',
      email TEXT NOT NULL, phone TEXT NOT NULL, location TEXT DEFAULT '', industry TEXT DEFAULT '',
      service TEXT NOT NULL, challenge TEXT NOT NULL, budget TEXT DEFAULT '',
      contact_method TEXT DEFAULT 'Email', status TEXT DEFAULT 'New', source TEXT DEFAULT 'website',
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
      subtitle TEXT DEFAULT '', industry TEXT DEFAULT '', kind TEXT DEFAULT 'UNIFYX-built system',
      problem TEXT DEFAULT '', solution TEXT DEFAULT '', modules TEXT DEFAULT '[]',
      stack TEXT DEFAULT '[]', outcomes TEXT DEFAULT '[]', accent TEXT DEFAULT '#E8B86D',
      preview TEXT DEFAULT 'fuel', published INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS pageviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT, path TEXT NOT NULL, referrer TEXT DEFAULT '',
      user_agent TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now'))
    );
  `);
  seedProjects(db as DB);
  return db as DB;
}

function seedProjects(db: DB) {
  const count = db.prepare("SELECT COUNT(*) AS c FROM projects").get() as { c: number };
  if (count.c > 0) return;
  // Imported lazily to avoid a cycle at module load in edge runtimes.
  const seed = [
    { slug: "mututsvafsms", name: "MUTUTSVA FSMS", subtitle: "Fuel Station Management System", industry: "Fuel & Energy", kind: "UNIFYX-built system", preview: "fuel", accent: "#E8B86D",
      problem: "A fuel station operation juggling pump sales, tank stock, multiple shifts and attendants — with end-of-shift reconciliation and head-office reporting dependent on manual records that were slow to compile and hard to verify.",
      solution: "A purpose-built fuel station management system that captures sales, stock and shift activity in one controlled system: stock monitored by tank, sales tied to shifts and attendants, and management reporting available without manual compilation.",
      modules: ["Tank & fuel stock monitoring", "Sales capture by product, pump and attendant", "Shift reconciliation & variance reporting", "Employee & attendant management", "Multi-branch management reporting", "Role-based access & audit trail"],
      stack: ["Next.js / React", "TypeScript", "PostgreSQL", "Secure authentication & role-based access"],
      outcomes: ["Sales, stock and shifts recorded in one system instead of manual records", "Shift variances visible the same day, while they can still be investigated", "Management reporting compiled from system data, not re-typed figures"] },
    { slug: "ruzawi-farm", name: "RUZAWI FARM", subtitle: "Smart Irrigation & Crop Monitoring System", industry: "Agriculture", kind: "UNIFYX-built system", preview: "farm", accent: "#95A673",
      problem: "Large-scale farming operations where crop records, irrigation activity and field operations were difficult to coordinate and track consistently across fields and seasons.",
      solution: "A smart irrigation and crop monitoring system that brings field records, crop information and irrigation activity into one organised platform — giving the farm team a shared, current picture of operations across fields.",
      modules: ["Field & crop records", "Irrigation activity monitoring", "Farm operations logging", "Input & inventory records", "Seasonal reporting by field"],
      stack: ["Next.js / React", "TypeScript", "PostgreSQL", "Responsive field-friendly interface"],
      outcomes: ["Farm operations recorded in one structured system", "Irrigation and crop activity visible across fields in one view", "Seasonal records retained properly for planning future cycles"] },
    { slug: "unifyx-service-desk", name: "UNIFYX SERVICE DESK", subtitle: "Repair Job Management System — Demonstration", industry: "Automotive & Repair Services", kind: "Demonstration system", preview: "desk", accent: "#D8875A",
      problem: "Repair workshops commonly lose money through job cards that go missing, work completed but never invoiced, and customers left uninformed. This demonstration shows how a structured job-management flow addresses each of those points.",
      solution: "A demonstration repair job management system showing the full lifecycle of a repair job: customer and vehicle booking, job card creation, technician assignment, status tracking, parts usage and invoicing — with a dashboard view of workshop load.",
      modules: ["Customer & vehicle records", "Job card creation and tracking", "Technician assignment", "Job status pipeline (booked → in progress → ready)", "Parts issued per job", "Invoice generation from completed jobs"],
      stack: ["Next.js / React", "TypeScript", "PostgreSQL", "Role-based workshop workflows"],
      outcomes: ["Demonstrates how every job moves through a controlled, visible pipeline", "Shows how invoicing can be generated directly from completed work", "Illustrates the workshop-load view managers need each morning"] },
  ];
  const insert = db.prepare(`INSERT INTO projects (slug,name,subtitle,industry,kind,problem,solution,modules,stack,outcomes,accent,preview,published)
    VALUES (@slug,@name,@subtitle,@industry,@kind,@problem,@solution,@modules,@stack,@outcomes,@accent,@preview,1)`);
  for (const p of seed) insert.run({ ...p, modules: JSON.stringify(p.modules), stack: JSON.stringify(p.stack), outcomes: JSON.stringify(p.outcomes) });
}

function listProjectsSqlite(publishedOnly = true): ProjectRow[] {
  const d = getDb();
  const rows = (publishedOnly
    ? d.prepare("SELECT * FROM projects WHERE published=1 ORDER BY id").all()
    : d.prepare("SELECT * FROM projects ORDER BY id").all()) as ProjectRow[];
  return rows.map((r) => ({ ...r }));
}
function getProjectSqlite(slug: string): ProjectRow | undefined {
  const r = getDb().prepare("SELECT * FROM projects WHERE slug=? AND published=1").get(slug) as ProjectRow | undefined;
  return r ? { ...r } : undefined;
}
function listEnquiriesSqlite(): Enquiry[] {
  return (getDb().prepare("SELECT * FROM enquiries ORDER BY id DESC").all() as Enquiry[]).map((r) => ({ ...r }));
}
function createEnquirySqlite(e: Record<string, string>): number {
  const r = getDb().prepare(`INSERT INTO enquiries (full_name,company,email,phone,location,industry,service,challenge,budget,contact_method,status,source)
    VALUES (@full_name,@company,@email,@phone,@location,@industry,@service,@challenge,@budget,@contact_method,'New','website')`).run(e);
  return Number(r.lastInsertRowid);
}
function setEnquiryStatusSqlite(id: number, status: string) {
  getDb().prepare("UPDATE enquiries SET status=? WHERE id=?").run(status, id);
}
function deleteEnquirySqlite(id: number) {
  getDb().prepare("DELETE FROM enquiries WHERE id=?").run(id);
}
function upsertProjectSqlite(p: Record<string, unknown>) {
  const d = getDb();
  if (p.id) {
    d.prepare(`UPDATE projects SET slug=@slug,name=@name,subtitle=@subtitle,industry=@industry,kind=@kind,problem=@problem,solution=@solution,modules=@modules,stack=@stack,outcomes=@outcomes,accent=@accent,preview=@preview,published=@published WHERE id=@id`).run(p);
  } else {
    d.prepare(`INSERT INTO projects (slug,name,subtitle,industry,kind,problem,solution,modules,stack,outcomes,accent,preview,published)
      VALUES (@slug,@name,@subtitle,@industry,@kind,@problem,@solution,@modules,@stack,@outcomes,@accent,@preview,@published)`).run(p);
  }
}
function deleteProjectSqlite(id: number) {
  getDb().prepare("DELETE FROM projects WHERE id=?").run(id);
}
function recordPageviewSqlite(pathname: string, referrer: string, ua: string) {
  try { getDb().prepare("INSERT INTO pageviews (path,referrer,user_agent) VALUES (?,?,?)").run(pathname.slice(0, 300), referrer.slice(0, 300), ua.slice(0, 200)); } catch { /* analytics must never break the page */ }
}
function analyticsSummarySqlite() {
  const d = getDb();
  const totalViews = (d.prepare("SELECT COUNT(*) c FROM pageviews").get() as { c: number }).c;
  const totalEnquiries = (d.prepare("SELECT COUNT(*) c FROM enquiries").get() as { c: number }).c;
  const newEnquiries = (d.prepare("SELECT COUNT(*) c FROM enquiries WHERE status='New'").get() as { c: number }).c;
  const views7d = (d.prepare("SELECT COUNT(*) c FROM pageviews WHERE created_at >= datetime('now','-7 days')").get() as { c: number }).c;
  const plainRows = (rows: unknown[]) => rows.map((r) => ({ ...(r as Record<string, unknown>) }));
  const topPages = plainRows(d.prepare("SELECT path, COUNT(*) c FROM pageviews GROUP BY path ORDER BY c DESC LIMIT 8").all());
  const byStatus = plainRows(d.prepare("SELECT status, COUNT(*) c FROM enquiries GROUP BY status").all());
  const byService = plainRows(d.prepare("SELECT service, COUNT(*) c FROM enquiries GROUP BY service ORDER BY c DESC").all());
  return { totalViews, totalEnquiries, newEnquiries, views7d, topPages, byStatus, byService };
}

export async function listProjects(publishedOnly = true): Promise<ProjectRow[]> {
  if (!useSupabase()) return listProjectsSqlite(publishedOnly);
  let query = getSupabase().from("projects").select("*").order("id", { ascending: true });
  if (publishedOnly) query = query.eq("published", true);
  const { data, error } = await query;
  if (error) throw error;
  return (data || []).map((row) => projectFromRemote(row as Record<string, unknown>));
}

export async function getProject(slug: string): Promise<ProjectRow | undefined> {
  if (!useSupabase()) return getProjectSqlite(slug);
  const { data, error } = await getSupabase().from("projects").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  if (error) throw error;
  return data ? projectFromRemote(data as Record<string, unknown>) : undefined;
}

export async function listEnquiries(): Promise<Enquiry[]> {
  if (!useSupabase()) return listEnquiriesSqlite();
  const { data, error } = await getSupabase().from("enquiries").select("*").order("id", { ascending: false });
  if (error) throw error;
  return (data || []) as Enquiry[];
}

export async function createEnquiry(e: Record<string, string>): Promise<number> {
  requirePersistentDatabaseForProductionWrites();
  if (!useSupabase()) return createEnquirySqlite(e);
  const { data, error } = await getSupabase().from("enquiries").insert(e).select("id").single();
  if (error) throw error;
  return Number(data.id);
}

export async function setEnquiryStatus(id: number, status: string): Promise<void> {
  requirePersistentDatabaseForProductionWrites();
  if (!useSupabase()) { setEnquiryStatusSqlite(id, status); return; }
  const { error } = await getSupabase().from("enquiries").update({ status }).eq("id", id);
  if (error) throw error;
}

export async function deleteEnquiry(id: number): Promise<void> {
  requirePersistentDatabaseForProductionWrites();
  if (!useSupabase()) { deleteEnquirySqlite(id); return; }
  const { error } = await getSupabase().from("enquiries").delete().eq("id", id);
  if (error) throw error;
}

export async function upsertProject(p: Record<string, unknown>): Promise<void> {
  requirePersistentDatabaseForProductionWrites();
  if (!useSupabase()) { upsertProjectSqlite(p); return; }
  const client = getSupabase();
  const values = projectToRemote(p);
  const { error } = p.id
    ? await client.from("projects").update(values).eq("id", Number(p.id))
    : await client.from("projects").insert(values);
  if (error) throw error;
}

export async function deleteProject(id: number): Promise<void> {
  requirePersistentDatabaseForProductionWrites();
  if (!useSupabase()) { deleteProjectSqlite(id); return; }
  const { error } = await getSupabase().from("projects").delete().eq("id", id);
  if (error) throw error;
}

export async function recordPageview(pathname: string, referrer: string, ua: string): Promise<void> {
  if (!useSupabase()) { recordPageviewSqlite(pathname, referrer, ua); return; }
  try {
    const { error } = await getSupabase().from("pageviews").insert({ path: pathname.slice(0, 300), referrer: referrer.slice(0, 300), user_agent: ua.slice(0, 200) });
    if (error) console.error("Could not record page view", error.message);
  } catch (error) { console.error("Could not record page view", error); }
}

export async function analyticsSummary() {
  if (!useSupabase()) return analyticsSummarySqlite();
  const { data, error } = await getSupabase().rpc("unifyx_analytics_summary");
  if (error) throw error;
  return data as ReturnType<typeof analyticsSummarySqlite>;
}
