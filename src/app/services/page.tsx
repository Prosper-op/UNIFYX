import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/lib/data";
import { Icon } from "@/components/ui";
import { PageHero, CTABand, ListBlock } from "@/components/Page";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Services — Custom Business Management Systems & Software Development Zimbabwe",
  description: "Custom business management systems, inventory & stock management, sales & financial reporting, workforce management, web applications, automation and websites — custom software developed around your Zimbabwean business requirements.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Our Services" crumb="Services"
        title="Software built around your business — not the other way round"
        intro="UNIFYX solutions are developed according to your individual business requirements, rather than forcing your team into unsuitable generic software. Start with our flagship service, or pick the capability your business needs most." />
      <section className="py-16 sm:py-20">
        <div className="container-x space-y-10">
          {SERVICES.map((s, idx) => (
            <Reveal key={s.slug}>
              <article id={s.slug} className={`card scroll-mt-28 overflow-hidden ${s.flagship ? "!border-brand/50 shadow-glow" : ""}`}>
                <div className="grid lg:grid-cols-[1fr_1.5fr]">
                  <div className={`p-7 sm:p-9 ${s.flagship ? "bg-brand/[0.08]" : "bg-white/[0.015]"}`}>
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand/15 text-cyanx"><Icon name={s.icon} size={28} /></span>
                      {s.flagship ? <span className="rounded-full bg-brand px-3 py-1 text-[11px] font-bold tracking-wide">FLAGSHIP SERVICE</span> : null}
                    </div>
                    <h2 className="mt-5 font-display text-2xl font-extrabold leading-tight">{s.title}</h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-300">{s.description}</p>
                    <Link href={`/contact?service=${encodeURIComponent(s.title)}`} className="btn-primary mt-6">Enquire About This Service <Icon name="arrow" size={16} /></Link>
                    <p className="mt-3 text-xs text-slate-500">0{i2s(idx)} · UNIFYX guarantee: built to your requirements, documented before we build.</p>
                  </div>
                  <div className="grid gap-7 border-t border-line p-7 sm:grid-cols-2 sm:p-9 lg:border-l lg:border-t-0">
                    <ListBlock title="Business problems addressed" items={s.problems} />
                    <ListBlock title="Key functionality" items={s.features} />
                    <ListBlock title="Benefits" items={s.benefits} />
                    <ListBlock title="Typical applications" items={s.applications} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CTABand title="Not sure which service fits your challenge?" text="Describe how your business operates today and where it breaks down — we'll recommend the right solution, honestly." />
    </>
  );
}
function i2s(i: number) { return i + 1; }
