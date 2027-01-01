import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui";
import { PageHero, CTABand } from "@/components/Page";
import Reveal from "@/components/Reveal";
import { PROCESS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About UNIFYX — Zimbabwean Software Development & Digital Solutions Company",
  description: "UNIFYX is a Zimbabwean technology company building custom business management systems and digital solutions. Our vision, mission, values and approach to software development.",
};

const VALUES = [
  ["Requirements before code", "We document how your business works before building anything. The system must fit the business — never the reverse."],
  ["Practical over impressive", "Technology should remove real operational pain. If a feature doesn't help your team work better, we won't sell it to you."],
  ["Security by default", "Authentication, permissions, validation and secure configuration are part of every build, not optional extras."],
  ["Honest delivery", "Clear scope, stated timelines, labelled demonstrations. We don't invent clients, results or capabilities."],
  ["Long-term partnership", "Deployment is the start. We maintain, support and improve the systems we build."],
  ["Quality craftsmanship", "Clean architecture, tested code and interfaces your team can learn quickly."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About UNIFYX" crumb="About Us"
        title="A Zimbabwean technology company making professional digital solutions accessible"
        intro="UNIFYX helps businesses replace inefficient manual processes with practical, secure and scalable digital solutions — technology designed around the way your business works." />
      <section className="py-16 sm:py-20">
        <div className="container-x space-y-16">
          <div className="grid items-start gap-10 lg:grid-cols-2">
            <Reveal>
              <div>
                <h2 className="font-display text-3xl font-extrabold">Turning Business Challenges Into Digital Solutions</h2>
                <div className="mt-4 space-y-4 leading-relaxed text-muted">
                  <p>Across Zimbabwe — in fuel stations, farms, retail businesses, workshops, schools and service firms — capable businesses are being held back by paper records, scattered spreadsheets and manual processes that no longer scale.</p>
                  <p>UNIFYX exists to fix that. We are a Zimbabwean technology company specialising in custom business management systems, software development and digital transformation. We analyse how a business operates, then design and build the system that fits — secure, practical and built to grow.</p>
                  <p>We believe professional-grade digital solutions should be accessible to Zimbabwean businesses of every size, delivered with the rigour of a serious software company and the accountability of a local partner you can actually reach.</p>
                </div>
                <Link href="/work" className="btn-secondary mt-6">See the systems we build <Icon name="arrow" size={15} /></Link>
              </div>
            </Reveal>
            <div className="space-y-5">
              <Reveal>
                <blockquote className="card border-l-4 !border-l-cyanx p-7">
                  <p className="eyebrow">Our Vision</p>
                  <p className="mt-3 font-display text-[19px] font-semibold leading-relaxed">&ldquo;To become a trusted technology partner driving digital transformation for businesses and organisations across Africa.&rdquo;</p>
                </blockquote>
              </Reveal>
              <Reveal delay={90}>
                <blockquote className="card border-l-4 !border-l-brand p-7">
                  <p className="eyebrow">Our Mission</p>
                  <p className="mt-3 font-display text-[19px] font-semibold leading-relaxed">&ldquo;To design and deliver practical, reliable and scalable digital solutions that help businesses operate smarter and grow.&rdquo;</p>
                </blockquote>
              </Reveal>
            </div>
          </div>

          <div>
            <Reveal><h2 className="text-center font-display text-3xl font-extrabold">Our core values</h2></Reveal>
            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {VALUES.map(([t, d], i) => (
                <Reveal key={t} delay={(i % 3) * 70}>
                  <article className="card h-full p-7">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand/15 font-display text-sm font-extrabold text-cyanx">0{i + 1}</span>
                    <h3 className="mt-4 font-display text-[17px] font-bold">{t}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{d}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-2">
            <Reveal>
              <div>
                <h2 className="font-display text-3xl font-extrabold">Our approach to software development</h2>
                <p className="mt-4 leading-relaxed text-muted">We follow a professional, documented process on every engagement — because reliable systems come from clear requirements and tested delivery, not shortcuts.</p>
                <ul className="mt-6 space-y-3.5">
                  {["Discovery first: we learn your operations before proposing technology", "Requirements documented and agreed before development starts", "Modern, maintainable stacks (Next.js/React, TypeScript, PostgreSQL)", "Security built in: authentication, role-based access, input validation", "Testing against real scenarios, then training and supported deployment", "Ongoing maintenance, backups and incremental improvement"].map((t) => (
                    <li key={t} className="flex gap-3 text-[15px] text-slate-200"><Icon name="check" size={18} className="mt-0.5 shrink-0 text-cyanx" />{t}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <ol className="card space-y-0 p-7">
                {PROCESS.map((s, i) => (
                  <li key={s.n} className="relative flex gap-4 pb-6 last:pb-0">
                    {i < PROCESS.length - 1 ? <span aria-hidden className="absolute left-[17px] top-10 h-[calc(100%-36px)] w-px bg-line" /> : null}
                    <span className="z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-brand/40 bg-navy-900 text-xs font-extrabold text-cyanx">{s.n}</span>
                    <span><b className="block text-[15px]">{s.title}</b><span className="mt-0.5 block text-[13.5px] leading-relaxed text-muted">{s.text}</span></span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <Reveal>
            <div className="rounded-3xl border border-line bg-navy-850 px-7 py-10 text-center sm:px-12">
              <p className="eyebrow">Our commitment</p>
              <p className="mx-auto mt-3 max-w-3xl font-display text-2xl font-bold leading-relaxed">Quality and innovation, delivered practically — for businesses across Zimbabwe and Africa.</p>
              <p className="mt-3 text-muted">BUILD. CONNECT. TRANSFORM.</p>
            </div>
          </Reveal>
        </div>
      </section>
      <CTABand title="Let's talk about how your business operates today." text="A short discovery conversation costs nothing — and it usually clarifies exactly which system would help most." />
    </>
  );
}
