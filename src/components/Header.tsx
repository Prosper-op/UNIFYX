"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/work", label: "Our Work" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="UNIFYX home">
      <Image
        src={compact ? "/unifyx-icon.png" : "/unifyx-logo.png"}
        alt="UNIFYX logo"
        width={compact ? 512 : 1690}
        height={compact ? 512 : 560}
        priority
        className={compact ? "h-10 w-10 rounded-xl" : "h-9 w-[118px] object-contain sm:h-10 sm:w-[132px]"}
      />
      {!compact && (
        <span className="leading-none">
          <span className="block text-[9px] font-bold tracking-[0.22em] text-muted">BUILD. CONNECT. TRANSFORM.</span>
        </span>
      )}
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open ]);
  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? "border-b border-line bg-navy-900/92 backdrop-blur-xl" : "bg-transparent"}`}>
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? "page" : undefined}
              className={`rounded-lg px-3.5 py-2 text-[14.5px] font-medium transition ${isActive(n.href) ? "text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"}`}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn-primary hidden !px-5 !py-2.5 text-sm sm:inline-flex">Discuss Your Project</Link>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-lg border border-line bg-white/[0.03] lg:hidden">
            {open ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            )}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line bg-navy-900 px-5 pb-6 pt-3 lg:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? "page" : undefined}
              className={`flex items-center justify-between border-b border-line/60 py-4 text-[16px] font-medium ${isActive(n.href) ? "text-white" : "text-slate-300"}`}>
              {n.label}<span aria-hidden className="text-cyanx">→</span>
            </Link>
          ))}
          <Link href="/contact" className="btn-primary mt-5 w-full">Discuss Your Project</Link>
          <p className="mt-4 text-center text-xs tracking-[0.2em] text-muted">BUILD. CONNECT. TRANSFORM.</p>
        </nav>
      )}
    </header>
  );
}
