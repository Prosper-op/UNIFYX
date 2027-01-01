import type { Metadata } from "next";
import Link from "next/link";
import { listProjects } from "@/lib/db";
import { Icon } from "@/components/ui";
import { PageHero, CTABand } from "@/components/Page";
import Reveal from "@/components/Reveal";
import { ProjectPreview } from "@/components/DashboardMockup";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Our Work — Fuel Station, Farm & Repair Management Systems by UNIFYX Zimbabwe",
  description: "See UNIFYX-built systems: MUTUTSVA FSMS fuel station management, RUZAWI FARM irrigation & crop monitoring, and the UNIFYX Service Desk repair job demonstration. Real software, honestly labelled.",
};

function parse(v: string): string[] { try { const a = JSON.parse(v); return Array.isArray(a) ? a.map(String) : []; } catch { return []; } }

export default async function WorkPage() {
  const projects = await listProjects(true);
  return (
    <>
      <PageHero eyebrow="Our Work" crumb="Our Work"
        title="Software we have actually built"
        intro="Each project below links to a full case study: the business challenge, the solution, the system modules and the technology used. Demonstrations are labelled as demonstrations — we do not invent clients or results." />
      <section className="py-16 sm:py-20">
        <div className="container-x space-y-8">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60}>
              <article className="card overflow-hidden">
                <div className="grid lg:grid-cols-2">
                  <div className="border-b border-line bg-navy-850/70 lg:border-b-0 lg:border-r">
                    <ProjectPreview kind={(["fuel", "farm", "desk"].includes(p.preview) ? p.preview : "fuel") as "fuel" | "farm" | "desk"} accent={p.accent} />
                    <p className="border-t border-line px-5 py-2.5 text-center text-[11.5px] text-slate-500">Application preview — interface representative of the delivered system. Live credentials are never published.</p>
                  </div>
                  <div className="flex flex-col p-7 sm:p-9">
                    <div className="flex flex-wrap gap-2">
                      <span className="chip">{p.industry}</span>
                      <span className={`chip ${p.kind.includes("Demonstration") ? "!border-amber-400/40 !text-amber-300" : "!border-emerald-400/40 !text-emerald-300"}`}>{p.kind}</span>
                    </div>
                    <h2 className="mt-4 font-display text-2xl font-extrabold">{p.name}</h2>
                    <p className="font-semibold text-cyanx">{p.subtitle}</p>
                    <p className="mt-3 text-[15px] font-semibold text-slate-200">The challenge</p>
                    <p className="mt-1 flex-1 text-[14.5px] leading-relaxed text-muted">{p.problem}</p>
                    <div className="mt-5">
                      <p className="text-[15px] font-semibold">Key modules</p>
                      <ul className="mt-2 flex flex-wrap gap-2">{parse(p.modules).slice(0, 4).map((m) => <li key={m} className="chip">{m}</li>)}</ul>
                    </div>
                    <Link href={`/work/${p.slug}`} className="btn-primary mt-7 self-start" aria-label={`View case study for ${p.name}`}>View Project Case Study <Icon name="arrow" size={16} /></Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
          {projects.length === 0 ? (
            <p className="rounded-2xl border border-line bg-panel p-8 text-center text-muted">Project case studies will appear here shortly. <Link href="/contact" className="text-cyanx underline">Ask us about our work</Link> in the meantime.</p>
          ) : null}
        </div>
      </section>
      <CTABand title="Want a system like one of these — for your business?" text="The modules above are starting points, not templates. Your system will be designed around your requirements." />
    </>
  );
}
