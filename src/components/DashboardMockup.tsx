export default function DashboardMockup() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-[#0A1526] shadow-glow" role="img"
      aria-label="Illustrative UNIFYX software interface preview. Demonstration layout only.">
      <div className="flex items-center gap-2 border-b border-line bg-navy-850 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 hidden rounded-md bg-white/[0.04] px-3 py-1 text-[11px] text-slate-400 sm:block">app.unifyx.co.zw</span>
        <span className="ml-auto text-[11px] font-semibold text-slate-400">UNIFYX · preview</span>
      </div>
      <div className="flex">
        <aside className="hidden w-40 shrink-0 border-r border-line p-4 md:block" aria-hidden>
          <p className="font-display text-sm font-extrabold tracking-widest">UNIFYX</p>
          <ul className="mt-5 space-y-1 text-[13px]">
            {["Dashboard", "Records", "Operations", "Reports", "Settings"].map((l, i) => (
              <li key={l} className={`rounded-lg px-3 py-2 ${i === 0 ? "bg-brand font-semibold text-white" : "text-slate-400"}`}>{l}</li>
            ))}
          </ul>
        </aside>
        <div className="min-w-0 flex-1 p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div><p className="font-display text-[16px] font-bold">Operations overview</p><p className="text-xs text-muted">Business management · overview</p></div>
            <span className="chip !py-0.5"><span className="h-2 w-2 rounded-full bg-cyanx" /> Demo workspace</span>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {[["Open records", "1,248", "+12 this week"], ["Tasks in progress", "36", "Across 4 teams"], ["Reports ready", "08", "Updated today"], ["Team members", "18", "3 locations"]].map(([l, value, note]) => (
              <div key={l} className="rounded-xl border border-line bg-white/[0.02] p-3.5">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">{l}</p>
                <p className="mt-2 font-display text-2xl font-extrabold">{value}</p>
                <p className="mt-1 text-[10px] text-slate-500">{note}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-3 lg:grid-cols-5">
            <div className="rounded-xl border border-line bg-white/[0.02] p-4 lg:col-span-3">
              <div className="mb-3 flex items-center justify-between"><p className="text-xs font-semibold">Operations activity</p><span className="text-[10px] text-slate-500">This week</span></div>
              <div className="flex h-24 items-end gap-1.5">
                {[40, 62, 55, 78, 68, 84, 72, 90, 80, 95].map((v, i) => (
                  <div key={i} className="flex-1 rounded-t-sm bg-brand/40" style={{ height: `${v}%` }} />
                ))}
              </div>
              <div className="mt-2 flex justify-between text-[9px] text-slate-500"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div>
            </div>
            <div className="space-y-3 rounded-xl border border-line bg-white/[0.02] p-4 lg:col-span-2">
              <p className="text-xs font-semibold">Workflow status</p>
              {["Completed", "In progress", "Pending"].map((l, i) => (
                <div key={l} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-cyanx" />
                  <span className="text-[13px] text-slate-300">{l}</span>
                  <div className="ml-auto h-1.5 w-16 rounded-full bg-white/[0.07]"><div className="h-full rounded-full bg-cyanx" style={{ width: `${[78, 54, 30][i]}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-4 text-center text-[11px] text-slate-500">Illustrative interface and demonstration figures only · no client data</p>
        </div>
      </div>
    </div>
  );
}

export function ProjectPreview({ kind, accent }: { kind: "fuel" | "farm" | "desk"; accent: string }) {
  const labels: Record<string, string> = { fuel: "Fuel operations module", farm: "Farm operations module", desk: "Job tracking module" };
  return (
    <div className="p-5" role="img" aria-label={`Illustrative ${labels[kind]} interface layout. Demonstration only.`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="font-display font-bold">{labels[kind]}</p>
          <p className="text-xs text-muted">Illustrative interface layout</p>
        </div>
        <span className="chip !py-0.5">Preview</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {["Records", "Activity", "Reports", "Settings"].map((l) => (
          <div key={l} className="rounded-xl border border-line bg-white/[0.02] p-3">
            <p className="text-[12px] font-semibold text-slate-300">{l}</p>
            <div className="mt-2 h-5 w-2/3 rounded-md bg-white/[0.07]" />
            <div className="mt-1.5 h-2.5 w-1/2 rounded-md bg-white/[0.04]" />
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-line bg-white/[0.02] p-3">
        <p className="mb-2 text-xs font-semibold">Activity</p>
        <div className="flex h-14 items-end gap-1.5">
          {[30, 55, 42, 70, 60, 82, 68, 90, 75, 85].map((v, i) => (
            <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${v}%`, backgroundColor: accent, opacity: 0.58 }} />
          ))}
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] text-slate-500">Demonstration layout — not real business data.</p>
    </div>
  );
}
