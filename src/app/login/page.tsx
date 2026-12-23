"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setErrorMsg(data.error); setStatus("error"); return; }
      router.push(data.redirectTo ?? "/dashboard");
      router.refresh();
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 pb-10 px-4 bg-mesh relative">
      <div className="absolute inset-0 bg-grid opacity-50" />

      <div className="w-full max-w-sm relative z-10">
        <div className="text-center mb-8">
          <div className="relative w-12 h-12 mx-auto mb-4">
            <Image src="/assets/img/aims-logo-transparent.png" alt="AIMS" fill className="object-contain" />
          </div>
          <h1 className="text-white text-2xl font-bold mb-1">Welcome back</h1>
          <p className="text-slate-400 text-sm">Sign in to your AIMS account</p>
        </div>

        <form onSubmit={handleSubmit} className="card card-elevated p-7 space-y-4" noValidate>
          <div>
            <label className="label" htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              className="input"
              placeholder="you@example.com"
              autoComplete="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className="label" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="input"
              placeholder="••••••••"
              autoComplete="current-password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          {status === "error" && (
            <p className="form-error">{errorMsg}</p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="btn btn-primary w-full justify-center"
          >
            {status === "loading" ? "Signing in..." : "Sign in"}
          </button>

          <p className="text-center text-xs text-slate-500">
            No account?{" "}
            <Link href="/register" className="text-cyan-400 hover:text-cyan-300 transition-colors">
              Create one
            </Link>
          </p>
        </form>

        <p className="text-center text-xs text-slate-700 mt-6">
          Demo: <code className="text-slate-600">demo.student@aimsportal.com</code> / <code className="text-slate-600">Student@2026!</code>
        </p>
      </div>
    </div>
  );
}
