import Link from "next/link";
import { Icon } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="grid-bg flex min-h-[85vh] items-center pb-20 pt-[140px]">
      <div className="container-x text-center">
        <p className="font-display text-[110px] font-extrabold leading-none text-brand/30 sm:text-[150px]" aria-hidden>404</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">This page took a wrong turn.</h1>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back to something useful.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">Back to Home <Icon name="arrow" size={16} /></Link>
          <Link href="/services" className="btn-secondary">Explore Our Services</Link>
          <Link href="/contact" className="btn-secondary">Contact UNIFYX</Link>
        </div>
        <p className="mt-10 text-xs tracking-[0.22em] text-slate-500">BUILD. CONNECT. TRANSFORM.</p>
      </div>
    </section>
  );
}
