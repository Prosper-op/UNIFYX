"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui";

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setError("");
    const f = new FormData(e.currentTarget);
    const res = await fetch("/api/admin/login", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: f.get("email"), password: f.get("password") }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok || !data.ok) { setError(data.error || "Login failed."); return; }
    router.push("/admin"); router.refresh();
  }
  return (
    <form onSubmit={onSubmit} className="card mx-auto w-full max-w-md p-8" aria-label="Administrator login">
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand/15 text-cyanx"><Icon name="shield" size={24} /></span>
      <h1 className="mt-5 font-display text-2xl font-extrabold">Administrator sign in</h1>
      <p className="mt-1.5 text-sm text-muted">UNIFYX admin — enquiries, portfolio and analytics. Access is logged and rate-limited.</p>
      {error ? <div role="alert" className="mt-5 rounded-xl border border-red-400/40 bg-red-400/[0.08] px-4 py-3 text-sm text-red-200">{error}</div> : null}
      <div className="mt-6 space-y-4">
        <div><label className="label" htmlFor="email">Admin email</label><input id="email" name="email" type="email" required autoComplete="username" className="input" placeholder="admin@…" /></div>
        <div><label className="label" htmlFor="password">Password</label><input id="password" name="password" type="password" required autoComplete="current-password" className="input" placeholder="••••••••••" /></div>
      </div>
      <button type="submit" disabled={busy} className="btn-primary mt-6 w-full disabled:opacity-60">{busy ? "Signing in…" : "Sign In Securely"}</button>
    </form>
  );
}
