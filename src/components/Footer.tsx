import Link from "next/link";
import { Logo } from "./Header";
import { SERVICES, INDUSTRIES, CONTACT_EMAIL, CONTACT_PHONE, whatsappLink } from "@/lib/data";

export default function Footer() {
  const wa = whatsappLink();
  return (
    <footer className="border-t border-line bg-navy-850">
      <div className="container-x py-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
              Turning Business Challenges Into Digital Solutions. Custom business management systems, software development and digital transformation — designed around the way your business works.
            </p>
            <div className="mt-6 space-y-2 text-sm text-muted">
              <p>Zimbabwe</p>
              {CONTACT_EMAIL ? <p><a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-cyanx">{CONTACT_EMAIL}</a></p> : <p><Link href="/contact" className="hover:text-cyanx">Reach us via the contact form</Link></p>}
              {CONTACT_PHONE ? <p><a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="hover:text-cyanx">{CONTACT_PHONE}</a></p> : null}
              {wa ? <p><a href={wa} target="_blank" rel="noreferrer" className="hover:text-cyanx">Chat on WhatsApp</a></p> : null}
            </div>
          </div>
          <nav aria-label="Services">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-[14.5px]">
              {SERVICES.map((s) => (
                <li key={s.slug}><Link href={`/services#${s.slug}`} className="text-muted transition hover:text-white">{s.title}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Industries and company">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Industries</h3>
            <ul className="mt-4 space-y-2.5 text-[14.5px]">
              {INDUSTRIES.map((i) => (
                <li key={i.slug}><Link href={`/industries#${i.slug}`} className="text-muted transition hover:text-white">{i.title}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-[14.5px]">
              <li><Link href="/about" className="text-muted hover:text-white">About Us</Link></li>
              <li><Link href="/work" className="text-muted hover:text-white">Our Work</Link></li>
              <li><Link href="/contact" className="text-muted hover:text-white">Contact Us</Link></li>
              <li><Link href="/privacy" className="text-muted hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-muted hover:text-white">Terms of Service</Link></li>
            </ul>
            <Link href="/contact" className="btn-primary mt-6 !px-5 !py-2.5 text-sm">Start a Project</Link>
          </nav>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-[13px] text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} UNIFYX. All rights reserved.</p>
          <p className="tracking-[0.18em]">BUILD. CONNECT. TRANSFORM.</p>
          <p>Technology designed around the way your business works.</p>
        </div>
      </div>
    </footer>
  );
}
