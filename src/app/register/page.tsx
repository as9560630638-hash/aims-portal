"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "", email: "", phone: "", college: "", password: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setErrorMsg(data.error); setStatus("error"); return; }
      router.push("/dashboard");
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
          <h1 className="text-white text-2xl font-bold mb-1">Create your account</h1>
          <p className="text-slate-400 text-sm">Join AIMS and start building real products</p>
        </div>

        <form onSubmit={handleSubmit} className="card card-elevated p-7 space-y-4" noValidate>
          <div>
            <label className="label" htmlFor="name">Full Name *</label>
            <input id="name" className="input" placeholder="Priya Sharma" required
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="label" htmlFor="email">Email Address *</label>
            <input id="email" type="email" className="input" placeholder="you@example.com" required
              autoComplete="email"
              value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="label" htmlFor="phone">Phone Number *</label>
            <input id="phone" className="input" placeholder="+91 98765 43210" required
              value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="label" htmlFor="college">College / University</label>
            <input id="college" className="input" placeholder="IIT Delhi"
              value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} />
          </div>
          <div>
            <label className="label" htmlFor="password">Password *</label>
            <input id="password" type="password" className="input" placeholder="Min 8 chars, 1 uppercase, 1 number"
              autoComplete="new-password" required
              value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>

          {status === "error" && (
            <p className="form-error">{errorMsg}</p>
          )}

          <button type="submit" disabled={status === "loading"} className="btn btn-primary w-full justify-center">
            {status === "loading" ? "Creating account..." : "Create account"}
          </button>

          <p className="text-center text-xs text-slate-500">
            Already have an account?{" "}
            <Link href="/login" className="text-cyan-400 hover:text-cyan-300 transition-colors">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
