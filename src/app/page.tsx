"use client";
import Link from "next/link";
import { SERVICES, INDUSTRIES, PROCESS, PROJECTS, whatsappLink, CONTACT_EMAIL } from "@/lib/data";
import DashboardMockup, { ProjectPreview } from "@/components/DashboardMockup";
import { Icon, SectionHead } from "@/components/ui";

export default function HomePage() {
  const wa = whatsappLink();

  return (
    <>
      {/* HERO */}
      <section className="grid-bg relative overflow-hidden pb-20 pt-[132px] sm:pb-24 sm:pt-[148px]">
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="max-w-2xl">
            <p className="animate-fade-up eyebrow !text-cyanx">UNIFYX · BUILD. CONNECT. TRANSFORM.</p>
            <h1 className="animate-fade-up mt-6 font-display text-[44px] font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-[68px]" style={{ animationDelay: "80ms" }}>
              Technology That Moves Your <span className="text-cyanx">Business Forward.</span>
            </h1>
            <p className="animate-fade-up mt-6 max-w-xl text-[17px] leading-relaxed text-muted sm:text-lg" style={{ animationDelay: "160ms" }}>
              We design and develop custom business management systems that simplify operations, improve efficiency and give businesses better control over their processes.
            </p>
            <div className="animate-fade-up mt-9 flex flex-col items-start gap-3 sm:flex-row" style={{ animationDelay: "240ms" }}>
              <Link href="/contact" className="btn-primary w-full sm:w-auto">Discuss Your Project <Icon name="arrow" size={17} /></Link>
              <Link href="/services" className="btn-secondary w-full sm:w-auto">Explore Our Solutions</Link>
            </div>
            <p className="mt-7 border-l-2 border-brand pl-3 text-sm leading-relaxed text-slate-400">Turning Business Challenges Into Digital Solutions. Built in Zimbabwe for businesses ready to work smarter.</p>
          </div>
          <div className="animate-fade-up min-w-0" style={{ animationDelay: "240ms" }}>
            <DashboardMockup />
            <p className="mt-3 text-right text-xs text-slate-500">A sample operations screen · demonstration data</p>
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section className="border-y border-line bg-navy-850/45 py-14 sm:py-16" aria-label="Core capabilities">
        <div className="container-x grid gap-0 md:grid-cols-3">
          {[
            { icon: "zap", t: "Business Process Automation", d: "Replace repetitive manual steps — reporting, alerts, approvals, reconciliations — with reliable systems that run themselves.", href: "/services#business-process-automation" },
            { icon: "code", t: "Custom Software Development", d: "Purpose-built business management systems and web applications, designed around your requirements — not adapted from generic templates.", href: "/services#custom-business-management-systems" },
            { icon: "layers", t: "Digital Transformation", d: "Move from paper, notebooks and scattered spreadsheets to structured, secure systems your whole business can rely on.", href: "/services#system-integration-maintenance" },
          ].map((c, i) => (
            <article key={c.t} className={`reveal px-0 py-6 md:px-7 md:py-2 ${i ? "border-t border-line md:border-l md:border-t-0" : ""}`} style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="flex items-center gap-3 text-cyanx"><span className="font-mono text-xs tracking-wider">0{i + 1}</span><Icon name={c.icon} size={19} /></div>
              <h2 className="mt-4 font-display text-xl font-bold">{c.t}</h2>
              <p className="mt-2.5 max-w-sm text-[15px] leading-relaxed text-muted">{c.d}</p>
              <Link href={c.href} className="btn-ghost mt-4">Learn more <Icon name="arrow" size={15} /></Link>
            </article>
          ))}
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <div className="reveal"><SectionHead eyebrow="What We Build" title="Services engineered around your business" text="Every UNIFYX solution starts with your requirements — not a product catalogue. Explore the capabilities below, then tell us what your business needs." /></div>
          <div className="mt-12 grid gap-x-10 sm:grid-cols-2">
            {SERVICES.map((s, i) => (
              <article key={s.slug} className={`reveal border-t py-6 ${s.flagship ? "border-brand/60" : "border-line"}`} style={{ transitionDelay: `${(i % 2) * 70}ms` }}>
                <div className="flex items-start gap-4">
                  <span className="mt-1 shrink-0 font-mono text-xs text-slate-500">{String(i + 1).padStart(2, "0")}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="font-display text-[17px] font-bold leading-snug">{s.title}</h3>
                      {s.flagship ? <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-cyanx">Core service</span> : null}
                    </div>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted">{s.short}</p>
                    <Link href={`/services#${s.slug}`} className="btn-ghost mt-3" aria-label={`About ${s.title}`}>Explore service <Icon name="arrow" size={14} /></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center"><Link href="/services" className="btn-secondary">View All Services in Detail</Link></div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="border-y border-line bg-navy-850/35 py-20 sm:py-24">
        <div className="container-x">
          <div className="reveal"><SectionHead eyebrow="Industries We Serve" title="Operational challenges we understand" text="Different industries break down in different ways. We build for the way yours actually operates — shifts, stock, fields, job cards and all." /></div>
          <div className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, i) => (
              <article key={ind.slug} className="reveal border-t border-line py-6" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <span className="text-cyanx"><Icon name={ind.icon} size={20} /></span>
                <h3 className="mt-3 font-display text-lg font-bold">{ind.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{ind.summary}</p>
                <ul className="mt-4 space-y-2">
                  {ind.solutions.slice(0, 3).map((s) => (
                    <li key={s} className="flex gap-2 text-[13.5px] text-slate-300"><span aria-hidden className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-cyanx/80" />{s}</li>
                  ))}
                </ul>
                <Link href={`/industries#${ind.slug}`} className="btn-ghost mt-4">How we help <Icon name="arrow" size={14} /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <div className="reveal"><SectionHead eyebrow="Featured Work" title="Real systems. Real business problems." text="A selection of UNIFYX-built systems — plus one clearly-labelled demonstration. No invented clients, no fabricated results." /></div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {PROJECTS.map((p, i) => (
              <article key={p.slug} className="card reveal flex flex-col overflow-hidden" style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="border-b border-line bg-navy-850/70"><ProjectPreview kind={p.preview} accent={p.accent} /></div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap gap-2">
                    <span className="chip">{p.industry}</span>
                    <span className={`chip ${p.kind.includes("Demonstration") ? "!border-amber-400/40 !text-amber-300" : "!border-emerald-400/40 !text-emerald-300"}`}>{p.kind}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-extrabold">{p.name}</h3>
                  <p className="text-sm font-semibold text-cyanx">{p.subtitle}</p>
                  <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-muted">{p.problem}</p>
                  <Link href={`/work/${p.slug}`} className="btn-secondary mt-5 w-full" aria-label={`View project ${p.name}`}>View Project <Icon name="arrow" size={15} /></Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center"><Link href="/work" className="btn-primary">See All Our Work</Link></div>
        </div>
      </section>

      {/* WHY + PROCESS */}
      <section className="border-y border-line bg-navy-850/35 py-20 sm:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div className="reveal">
            <SectionHead align="left" eyebrow="Why Choose UNIFYX" title="A technology partner, not just a supplier" />
            <ul className="mt-8 space-y-5">
              {[
                ["Built around your requirements", "Solutions shaped by how your business works — never forced into unsuitable generic software."],
                ["Practical & scalable technology", "Modern, maintainable systems that work today and grow with you, without rewrites."],
                ["Professional development process", "Discovery, documented requirements, designed solutions, tested delivery — no guessing."],
                ["Security-conscious development", "Authentication, role-based access, validation and secure configuration from the start."],
                ["Reliable ongoing support", "Deployment is the beginning: updates, backups and support keep your system dependable."],
                ["Long-term partnership", "We succeed when your systems keep working — so we build relationships, not one-off sales."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4">
                  <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand/15 text-cyanx"><Icon name="check" size={16} /></span>
                  <span><b className="block text-[16px]">{t}</b><span className="mt-0.5 block text-[14.5px] leading-relaxed text-muted">{d}</span></span>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal">
            <SectionHead align="left" eyebrow="How We Work" title="Our process, step by step" />
            <ol className="mt-8 space-y-0">
              {PROCESS.map((s, i) => (
                <li key={s.n} className="relative flex gap-5 pb-7 last:pb-0">
                  {i < PROCESS.length - 1 ? <span aria-hidden className="absolute left-[23px] top-12 h-[calc(100%-44px)] w-px bg-line" /> : null}
                  <span className="z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-brand/40 bg-navy-900 font-display text-sm font-extrabold text-cyanx">{s.n}</span>
                  <span className="pt-1.5"><b className="block text-[16px]">{s.title}</b><span className="mt-1 block text-[14.5px] leading-relaxed text-muted">{s.text}</span></span>
                </li>
              ))}
            </ol>
            <Link href="/about" className="btn-ghost mt-6">More about how we work <Icon name="arrow" size={14} /></Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <div className="reveal relative overflow-hidden border-y border-line bg-navy-850/45 px-6 py-14 text-center sm:px-12">
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Your Business Deserves Better Systems.</h2>
              <p className="mt-4 text-[16.5px] leading-relaxed text-muted">Let&apos;s discuss how technology can improve the way your business operates.</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/contact" className="btn-primary w-full sm:w-auto">Start a Project <Icon name="arrow" size={16} /></Link>
                {wa ? <a href={wa} target="_blank" rel="noreferrer" className="btn-secondary w-full sm:w-auto">Chat on WhatsApp</a> : null}
                {CONTACT_EMAIL ? <a href={`mailto:${CONTACT_EMAIL}`} className="btn-secondary w-full sm:w-auto">Email Us</a> : null}
              </div>
              <p className="mt-6 text-xs tracking-[0.2em] text-slate-500">UNIFYX · BUILD. CONNECT. TRANSFORM.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
