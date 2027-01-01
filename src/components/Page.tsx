import Link from "next/link";
import { Icon } from "./ui";
import { whatsappLink, CONTACT_EMAIL } from "@/lib/data";
import Reveal from "./Reveal";

export function PageHero({ eyebrow, title, intro, crumb }: { eyebrow: string; title: string; intro: string; crumb: string }) {
  return (
    <section className="grid-bg relative overflow-hidden border-b border-line pb-14 pt-[140px]">
      <div aria-hidden className="pointer-events-none absolute -top-32 right-[-8%] h-80 w-[480px] rounded-full bg-brand/20 blur-[120px]" />
      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
          <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden>/</span> <span className="text-white" aria-current="page">{crumb}</span>
        </nav>
        <p className="eyebrow mt-7">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">{intro}</p>
      </div>
    </section>
  );
}

export function CTABand({ title = "Tell us how your business works. We'll build the system around it.", text = "Book a no-obligation discovery discussion about your operational challenges." }: { title?: string; text?: string }) {
  const wa = whatsappLink();
  return (
    <Reveal>
      <section className="container-x pb-20">
        <div className="relative overflow-hidden rounded-3xl border border-brand/30 bg-navy-850 px-6 py-12 text-center sm:px-12">
          <div aria-hidden className="absolute -top-28 left-1/2 h-64 w-[480px] -translate-x-1/2 rounded-full bg-brand/25 blur-[100px]" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">{title}</h2>
            <p className="mt-3 text-muted">{text}</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary">Start a Project <Icon name="arrow" size={16} /></Link>
              {wa ? <a href={wa} target="_blank" rel="noreferrer" className="btn-secondary">Chat on WhatsApp</a> : null}
              {CONTACT_EMAIL ? <a href={`mailto:${CONTACT_EMAIL}`} className="btn-secondary">Email UNIFYX</a> : null}
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="text-sm font-bold uppercase tracking-wider text-cyanx">{title}</h4>
      <ul className="mt-3 space-y-2.5">
        {items.map((i) => (
          <li key={i} className="flex gap-2.5 text-[14.5px] leading-relaxed text-slate-300">
            <Icon name="check" size={16} className="mt-0.5 shrink-0 text-cyanx" />{i}
          </li>
        ))}
      </ul>
    </div>
  );
}
