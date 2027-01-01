import type { Metadata } from "next";
import { PageHero } from "@/components/Page";
import EnquiryForm from "@/components/EnquiryForm";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/ui";
import { PROCESS, whatsappLink, CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact UNIFYX — Discuss Your Software Project | Zimbabwe",
  description: "Start a project with UNIFYX: custom business management systems, inventory, sales, workforce systems, web applications and automation for Zimbabwean businesses. Working enquiry form + WhatsApp.",
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string; industry?: string }> }) {
  const sp = await searchParams;
  const wa = whatsappLink("Hello UNIFYX, I'd like to discuss a project for my business.");
  const formAvailable = process.env.DATABASE_BACKEND === "supabase" && Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
  const serviceMap: Record<string, string> = {
    "Custom Business Management Systems": "Custom Management Systems",
    "Inventory & Stock Management": "Inventory Management",
    "Sales & Financial Reporting Systems": "Sales Management",
    "Employee & Workforce Management": "Employee Management",
    "Web Application Development": "Web Applications",
    "Business Process Automation": "Business Automation",
    "Website Development": "Website Development",
    "System Integration & Maintenance": "Other",
  };
  const initialService = serviceMap[sp.service || ""] || (sp.service || "");
  return (
    <>
      <PageHero eyebrow="Contact Us" crumb="Contact"
        title="Let's discuss how technology can improve the way your business operates"
        intro={formAvailable ? "Tell us about your business and we'll respond with practical next steps." : "Talk directly with UNIFYX about the system or digital solution your business needs."} />
      <section className="py-14 sm:py-16">
        <div className="container-x grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
          <Reveal><EnquiryForm initialService={initialService} initialIndustry={sp.industry || ""} formAvailable={formAvailable} /></Reveal>
          <div className="space-y-5">
            <Reveal delay={60}>
              <div className="card p-6">
                <h2 className="font-display text-lg font-bold">Direct contact</h2>
                <ul className="mt-4 space-y-3.5 text-[14.5px] text-slate-300">
                  <li className="flex gap-3"><Icon name="pin" size={18} className="mt-0.5 shrink-0 text-cyanx" />Zimbabwe — serving businesses nationwide</li>
                  {CONTACT_EMAIL ? <li className="flex gap-3"><Icon name="mail" size={18} className="mt-0.5 shrink-0 text-cyanx" /><a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-cyanx">{CONTACT_EMAIL}</a></li> : null}
                  {CONTACT_PHONE ? <li className="flex gap-3"><Icon name="phone" size={18} className="mt-0.5 shrink-0 text-cyanx" /><a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="hover:text-cyanx">{CONTACT_PHONE} (calls)</a></li> : null}
                  {wa ? <li className="flex gap-3"><Icon name="phone" size={18} className="mt-0.5 shrink-0 text-cyanx" /><a href={wa} target="_blank" rel="noreferrer" className="hover:text-cyanx">Chat on WhatsApp</a></li> : null}
                  <li className="flex gap-3"><Icon name="clock" size={18} className="mt-0.5 shrink-0 text-cyanx" />Mon–Fri business hours · enquiries answered in order</li>
                </ul>
                {!wa ? <p className="mt-4 rounded-lg border border-line bg-white/[0.02] p-3 text-[12.5px] leading-relaxed text-slate-400">WhatsApp number is configured by the UNIFYX administrator (NEXT_PUBLIC_WHATSAPP_NUMBER). Until then, the form above is the fastest reliable route.</p> : null}
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="card p-6">
                <h2 className="font-display text-lg font-bold">What happens after you enquire?</h2>
                <ol className="mt-4 space-y-4">
                  {PROCESS.slice(0, 3).map((s) => (
                    <li key={s.n} className="flex gap-3.5">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-brand/40 text-[11px] font-extrabold text-cyanx">{s.n}</span>
                      <span><b className="block text-[14.5px]">{s.title}</b><span className="block text-[13px] leading-relaxed text-muted">{s.text}</span></span>
                    </li>
                  ))}
                </ol>
                <p className="mt-4 border-t border-line pt-4 text-[13px] leading-relaxed text-slate-400">No obligation, no pressure selling. If the honest answer is that you don&apos;t need custom software yet, we&apos;ll say so.</p>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="rounded-2xl border border-brand/30 bg-brand/[0.06] p-6">
                <p className="font-display font-bold">BUILD. CONNECT. TRANSFORM.</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">Technology designed around the way your business works.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
