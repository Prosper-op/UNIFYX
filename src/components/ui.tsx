export function Icon({ name, size = 22, className = "" }: { name: string; size?: number; className?: string }) {
  const p: Record<string, React.ReactNode> = {
    layers: <><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></>,
    box: <><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" /><path d="M3 8l9 5 9-5M12 13v8" /></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5M16 5a3.5 3.5 0 0 1 0 6.6M17.5 15.3c2 .6 3.4 2.2 4 4.7" /></>,
    code: <><path d="M8 6l-6 6 6 6M16 6l6 6-6 6" /></>,
    zap: <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.9 5.7 3.9 9S14.5 18.4 12 21c-2.5-2.6-3.9-5.7-3.9-9S9.5 5.6 12 3z" /></>,
    puzzle: <><path d="M9 3h6v3a3 3 0 1 0 3 3h3v6h-3a3 3 0 1 1-3 3H9v-3a3 3 0 1 0-3-3H3V9h3a3 3 0 1 1 3-3V3z" /></>,
    fuel: <><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14M15 9h2a2 2 0 0 1 2 2v5a2.5 2.5 0 0 0 5 0V8l-3-3" /><path d="M8 7h4M8 11h4M8 15h4" /></>,
    leaf: <><path d="M4 20C4 11 10 4 20 4c0 10-7 16-16 16z" /><path d="M4 20C7 14 11 10 17 7" /></>,
    cart: <><circle cx="9" cy="20" r="1.6" /><circle cx="17" cy="20" r="1.6" /><path d="M2 3h3l2.6 12.5a2 2 0 0 0 2 1.5h7.9a2 2 0 0 0 2-1.6L21 7H6" /></>,
    wrench: <path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 2.7-2.7a4.5 4.5 0 0 1 1 0z" />,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z" /><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" /></>,
    check: <path d="M4 12.5l5 5L20 6.5" />,
    arrow: <><path d="M4 12h16M14 6l6 6-6 6" /></>,
    shield: <><path d="M12 3l8 3v6c0 5-3.5 7.8-8 9-4.5-1.2-8-4-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.9.7a2 2 0 0 1 1.6 1.9z" />,
    mail: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M3 6l9 7 9-7" /></>,
    pin: <><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" /><circle cx="12" cy="10" r="2.6" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></>,
    gauge: <><path d="M4 15a8 8 0 1 1 16 0" /><path d="M12 15l4-5" /><path d="M2 19h20" /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">{p[name] || p.layers}</svg>
  );
}

export function SectionHead({ eyebrow, title, text, align = "center" }: { eyebrow: string; title: string; text?: string; align?: "center" | "left" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">{title}</h2>
      {text ? <p className="mt-4 text-[16.5px] leading-relaxed text-muted">{text}</p> : null}
    </div>
  );
}
