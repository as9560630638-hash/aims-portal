"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", subject: "", message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setErrorMsg(data.error); setStatus("error"); return; }
      setStatus("success");
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="wrap relative">
          <div className="badge badge-cyan mb-5">Reach Us</div>
          <h1 className="text-white max-w-2xl mb-5">
            Let&apos;s discuss your next web deployment or AI project
          </h1>
          <p className="text-slate-400 text-lg max-w-xl">
            Fill in the form or call our engineering desk directly.
            We respond within 24 hours.
          </p>
        </div>
      </section>

      <section className="section-pad bg-[#080E1A]">
        <div className="wrap">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="card p-6">
                <h3 className="text-white font-semibold mb-4">Direct Contact</h3>
                <div className="space-y-4">
                  <a href="tel:9034524029" className="flex items-center gap-3 text-slate-300 hover:text-cyan-400 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0">
                      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .84h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
                    </div>
                    <div>
                      <div className="text-sm font-medium">+91 9034524029</div>
                      <div className="text-xs text-slate-500">Engineering helpline</div>
                    </div>
                  </a>
                  <a href="mailto:info@anandinfomedia.com" className="flex items-center gap-3 text-slate-300 hover:text-cyan-400 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
                      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    </div>
                    <div>
                      <div className="text-sm font-medium">info@anandinfomedia.com</div>
                      <div className="text-xs text-slate-500">General inquiries</div>
                    </div>
                  </a>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white/[0.04] text-slate-400 flex items-center justify-center shrink-0">
                      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                    </div>
                    <div>
                      <div className="text-sm text-slate-300 font-medium">Response within 24 hours</div>
                      <div className="text-xs text-slate-500">Mon–Sat, 9am–7pm IST</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <h3 className="text-white font-semibold mb-3">Anand Info Media Solutions Pvt Ltd</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Engineering Studio & Internship Academy.
                  Enterprise AI, cloud deployment, and full-stack engineering
                  solutions since 2020.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {status === "success" ? (
                <div className="card p-10 text-center">
                  <div className="w-14 h-14 rounded-full bg-green-500/10 text-green-400 flex items-center justify-center mx-auto mb-4">
                    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <h3 className="text-white font-semibold mb-2">Inquiry submitted!</h3>
                  <p className="text-slate-400">We&apos;ll reach out within 24 hours at the email you provided.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card p-8 space-y-5" noValidate>
                  <h2 className="text-white font-bold text-xl">Submit Inquiry</h2>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="label" htmlFor="name">Your Name *</label>
                      <input
                        id="name"
                        className="input"
                        placeholder="Priya Sharma"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="label" htmlFor="phone">Phone Number *</label>
                      <input
                        id="phone"
                        className="input"
                        placeholder="+91 98765 43210"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="label" htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      type="email"
                      className="input"
                      placeholder="priya@example.com"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="label" htmlFor="subject">Service Interested In</label>
                    <input
                      id="subject"
                      className="input"
                      placeholder="e.g. AI Chatbot, Web Hosting, Web Dev Internship"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="label" htmlFor="message">Project Details *</label>
                    <textarea
                      id="message"
                      className="input h-32 resize-none"
                      placeholder="Tell us about your project or what you'd like to learn..."
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  {status === "error" && (
                    <p className="form-error">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn btn-primary w-full justify-center btn-lg"
                  >
                    {status === "loading" ? "Submitting..." : "Submit Inquiry"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
