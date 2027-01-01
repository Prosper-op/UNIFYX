"use client";
import { useState } from "react";
import { SERVICE_OPTIONS, BUDGET_OPTIONS, CONTACT_METHODS, INDUSTRIES, whatsappLink, CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/data";
import { Icon } from "@/components/ui";

export default function EnquiryForm({ initialService = "", initialIndustry = "", formAvailable = false }: { initialService?: string; initialIndustry?: string; formAvailable?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const wa = whatsappLink();

  if (!formAvailable) return (
    <section className="card p-7 sm:p-9" aria-labelledby="enquiry-heading">
      <h2 id="enquiry-heading" className="font-display text-2xl font-extrabold">Start a project conversation</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">Our online enquiry form is being connected. You can reach the UNIFYX team directly using any of these channels.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {wa ? <a href={wa} target="_blank" rel="noreferrer" className="btn-primary">WhatsApp us <Icon name="arrow" size={16} /></a> : null}
        {CONTACT_EMAIL ? <a href={`mailto:${CONTACT_EMAIL}`} className="btn-secondary">Email UNIFYX</a> : null}
        {CONTACT_PHONE ? <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="btn-secondary">Call UNIFYX</a> : null}
      </div>
      <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-slate-500">By contacting us, you agree to our <a href="/privacy" className="underline hover:text-cyanx">Privacy Policy</a>.</p>
    </section>
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending"); setError("");
    const form = e.currentTarget;
    const f = new FormData(form);
    const payload = Object.fromEntries(f.entries());
    try {
      const res = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) { setError(data.error || "Something went wrong. Please try again or contact us directly."); setState("idle"); return; }
      setState("done");
      form.reset();
    } catch {
      setError("We couldn't reach the server. Check your connection and try again — or use WhatsApp below.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="card p-8 text-center" role="status">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-400/15 text-emerald-400"><Icon name="check" size={30} /></span>
        <h2 className="mt-5 font-display text-2xl font-extrabold">Enquiry received — thank you.</h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">Your project enquiry has been stored securely and sent to the UNIFYX team. We&apos;ll review it and respond using your preferred contact method.</p>
        <button type="button" onClick={() => setState("idle")} className="btn-secondary mt-6">Send another enquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card p-7 sm:p-9" aria-label="Project enquiry form">
      <h2 className="font-display text-2xl font-extrabold">Start a project enquiry</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">Tell us about your business and the challenge you&apos;re facing. Fields marked <span className="text-cyanx">*</span> are required.</p>

      {!formAvailable ? <div role="status" className="mt-5 rounded-xl border border-amber-300/30 bg-amber-300/[0.06] px-4 py-3.5 text-sm leading-relaxed text-amber-100">Online form submissions are being set up. Please contact us directly using WhatsApp, email or phone below; those channels are available now.</div> : null}

      {error ? (
        <div role="alert" className="mt-5 rounded-xl border border-red-400/40 bg-red-400/[0.08] px-4 py-3.5 text-[14.5px] text-red-200">{error}</div>
      ) : null}

      {/* honeypot */}
      <div className="hidden" aria-hidden="true">
        <label>Company website<input name="company_website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div><label className="label" htmlFor="fullName">Full name <span className="text-cyanx">*</span></label><input id="fullName" name="fullName" required autoComplete="name" className="input" placeholder="e.g. Tendai Moyo" /></div>
        <div><label className="label" htmlFor="company">Company / business name</label><input id="company" name="company" autoComplete="organization" className="input" placeholder="e.g. Moyo Retail (Pvt) Ltd" /></div>
        <div><label className="label" htmlFor="email">Email address <span className="text-cyanx">*</span></label><input id="email" name="email" type="email" required autoComplete="email" className="input" placeholder="you@company.co.zw" /></div>
        <div><label className="label" htmlFor="phone">Phone number <span className="text-cyanx">*</span></label><input id="phone" name="phone" type="tel" required autoComplete="tel" className="input" placeholder="+263 … (include country code)" /></div>
        <div><label className="label" htmlFor="location">Business location</label><input id="location" name="location" autoComplete="address-level2" className="input" placeholder="City / town" /></div>
        <div><label className="label" htmlFor="industry">Industry</label>
          <select id="industry" name="industry" className="input" defaultValue={initialIndustry}>
            <option value="">Select your industry…</option>
            {INDUSTRIES.map((i) => <option key={i.slug} value={i.title}>{i.title}</option>)}
            <option value="Other">Other</option>
          </select>
        </div>
        <div><label className="label" htmlFor="service">Service required <span className="text-cyanx">*</span></label>
          <select id="service" name="service" required className="input" defaultValue={initialService}>
            <option value="">Select a service…</option>
            {SERVICE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div><label className="label" htmlFor="budget">Estimated budget</label>
          <select id="budget" name="budget" className="input" defaultValue="">
            <option value="">Prefer not to say yet</option>
            {BUDGET_OPTIONS.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label className="label" htmlFor="challenge">Describe your business challenge <span className="text-cyanx">*</span></label>
        <textarea id="challenge" name="challenge" required rows={6} className="input resize-y" placeholder="What processes are manual or painful today? Who uses them? What would a good system need to do? The more specific you are, the better our first response will be." />
      </div>

      <fieldset className="mt-5">
        <legend className="label !mb-2">Preferred contact method</legend>
        <div className="flex flex-wrap gap-2">
          {CONTACT_METHODS.map((m, i) => (
            <label key={m} className="cursor-pointer">
              <input type="radio" name="contactMethod" value={m} defaultChecked={i === 0} className="peer sr-only" />
              <span className="inline-flex rounded-lg border border-line bg-navy-850 px-4 py-2.5 text-sm font-semibold text-slate-300 transition peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-cyanx">{m}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {formAvailable ? <button type="submit" disabled={state === "sending"} className="btn-primary mt-7 w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
        {state === "sending" ? "Sending your enquiry…" : <>Send Enquiry <Icon name="arrow" size={16} /></>}
      </button> : null}
      <p className="mt-3 text-xs leading-relaxed text-slate-500">By submitting, you agree to our <a href="/privacy" className="underline hover:text-cyanx">Privacy Policy</a>. We only use these details to respond to your enquiry.</p>

      {wa ? (
        <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-emerald-400/30 bg-emerald-400/[0.05] p-4 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-200"><b>Prefer WhatsApp?</b> Message us directly — response times are usually fastest there.</p>
          <a href={wa} target="_blank" rel="noreferrer" className="btn-ghost shrink-0">Open WhatsApp <Icon name="arrow" size={14} /></a>
        </div>
      ) : (
        <p className="mt-6 rounded-xl border border-line bg-white/[0.02] p-4 text-[13px] leading-relaxed text-slate-400">Prefer to talk first? Please use the form above — a WhatsApp option will appear here once the company number is configured by the administrator.</p>
      )}
    </form>
  );
}
