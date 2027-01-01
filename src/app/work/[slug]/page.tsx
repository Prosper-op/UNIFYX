import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, listProjects } from "@/lib/db";
import { Icon } from "@/components/ui";
import { CTABand, ListBlock } from "@/components/Page";
import Reveal from "@/components/Reveal";
import { ProjectPreview } from "@/components/DashboardMockup";

export const dynamic = "force-dynamic";

function parse(v: string): string[] { try { const a = JSON.parse(v); return Array.isArray(a) ? a.map(String) : []; } catch { return []; } }
function jsonLdString(value: unknown): string {
  // JSON is embedded in an HTML script element, where a database value such as
  // `</script>` must not be allowed to terminate the element.
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) return { title: "Project not found" };
  return {
    title: `${p.name} — ${p.subtitle}`,
    description: `${p.name}: ${p.subtitle}. ${p.problem.slice(0, 150)}… Case study by UNIFYX, Zimbabwean software development company.`,
  };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) notFound();
  const others = (await listProjects(true)).filter((x) => x.slug !== slug);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "SoftwareApplication", name: p.name,
    applicationCategory: "BusinessApplication", operatingSystem: "Web",
    description: p.solution, offers: { "@type": "Offer", priceCurrency: "USD" },
    provider: { "@type": "ProfessionalService", name: "UNIFYX", areaServed: "Zimbabwe" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <section className="grid-bg relative overflow-hidden border-b border-line pb-12 pt-[140px]">
        <div aria-hidden className="pointer-events-none absolute -top-32 right-[-8%] h-80 w-[480px] rounded-full blur-[120px]" style={{ background: `${p.accent}33` }} />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
            <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden>/</span>{" "}
            <Link href="/work" className="hover:text-white">Our Work</Link> <span aria-hidden>/</span>{" "}
            <span className="text-white" aria-current="page">{p.name}</span>
          </nav>
          <div className="mt-7 flex flex-wrap gap-2">
            <span className="chip">{p.industry}</span>
            <span className={`chip ${p.kind.includes("Demonstration") ? "!border-amber-400/40 !text-amber-300" : "!border-emerald-400/40 !text-emerald-300"}`}>{p.kind}</span>
          </div>
          <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">{p.name}</h1>
          <p className="mt-2 text-lg font-semibold" style={{ color: p.accent }}>{p.subtitle}</p>
          <p className="mt-5 max-w-3xl text-[16.5px] leading-relaxed text-muted">{p.solution}</p>
        </div>
      </section>

      <section className="py-14">
        <div className="container-x">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-line bg-[#0A1526] shadow-card">
              <ProjectPreview kind={(["fuel", "farm", "desk"].includes(p.preview) ? p.preview : "fuel") as "fuel" | "farm" | "desk"} accent={p.accent} />
            </div>
            <p className="mt-3 text-center text-xs text-slate-500">Application preview rendered from the system interface pattern. Demonstration figures only — no live business data is published here.</p>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div className="space-y-10">
              <Reveal>
                <section aria-labelledby="challenge">
                  <h2 id="challenge" className="font-display text-2xl font-extrabold">Business challenge</h2>
                  <p className="mt-3 leading-relaxed text-muted">{p.problem}</p>
                </section>
              </Reveal>
              <Reveal>
                <section aria-labelledby="solution">
                  <h2 id="solution" className="font-display text-2xl font-extrabold">Proposed solution</h2>
                  <p className="mt-3 leading-relaxed text-muted">{p.solution}</p>
                </section>
              </Reveal>
              <Reveal>
                <section aria-labelledby="outcomes">
                  <h2 id="outcomes" className="font-display text-2xl font-extrabold">Key outcomes</h2>
                  <p className="mt-2 text-sm text-slate-500">Stated qualitatively and only where they describe what the system does — we do not publish invented percentages or testimonials.</p>
                  <ul className="mt-4 space-y-3">
                    {parse(p.outcomes).map((o) => (
                      <li key={o} className="flex gap-3 rounded-xl border border-line bg-panel px-4 py-3.5 text-[15px] text-slate-200">
                        <Icon name="check" size={18} className="mt-0.5 shrink-0 text-cyanx" />{o}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            </div>
            <aside className="space-y-8">
              <Reveal>
                <div className="card p-6"><ListBlock title="System modules" items={parse(p.modules)} /></div>
              </Reveal>
              <Reveal delay={80}>
                <div className="card p-6"><ListBlock title="Technology stack" items={parse(p.stack)} /></div>
              </Reveal>
              <Reveal delay={120}>
                <div className="rounded-2xl border border-brand/40 bg-brand/[0.06] p-6">
                  <h3 className="font-display text-lg font-bold">Need something similar?</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">Your version would be designed around your operations, your users and your reporting — not copied from this project.</p>
                  <Link href={`/contact?service=${encodeURIComponent("Custom Management Systems")}`} className="btn-primary mt-4 w-full">Discuss a Similar System <Icon name="arrow" size={15} /></Link>
                </div>
              </Reveal>
            </aside>
          </div>

          {others.length ? (
            <Reveal>
              <section className="mt-16 border-t border-line pt-10" aria-label="More projects">
                <h2 className="font-display text-2xl font-extrabold">More of our work</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {others.map((o) => (
                    <Link key={o.slug} href={`/work/${o.slug}`} className="card group p-6">
                      <span className="chip">{o.industry}</span>
                      <h3 className="mt-3 font-display text-xl font-bold group-hover:text-cyanx">{o.name}</h3>
                      <p className="text-sm font-semibold text-cyanx">{o.subtitle}</p>
                      <span className="btn-ghost mt-3">View case study <Icon name="arrow" size={14} /></span>
                    </Link>
                  ))}
                </div>
              </section>
            </Reveal>
          ) : null}
        </div>
      </section>
      <CTABand />
    </>
  );
}
