"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function VerifyPage() {
  const [code, setCode] = useState("");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = code.trim().toUpperCase();
    if (trimmed) router.push(`/verify/${trimmed}`);
  }

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 pb-10 px-4 bg-mesh relative">
      <div className="absolute inset-0 bg-grid opacity-50" />

      <div className="w-full max-w-md relative z-10 text-center">
        <div className="relative w-16 h-16 mx-auto mb-6">
          <Image src="/assets/img/cert-seal.png" alt="AIMS seal" fill className="object-contain" />
        </div>
        <h1 className="text-white text-2xl font-bold mb-2">Verify Certificate</h1>
        <p className="text-slate-400 text-sm mb-8">
          Enter the unique certificate code from the bottom of an AIMS certificate
          to verify its authenticity.
        </p>

        <form onSubmit={handleSubmit} className="card card-elevated p-7 space-y-4">
          <div>
            <label className="label text-left block" htmlFor="cert-code">Certificate Code</label>
            <input
              id="cert-code"
              className="input text-center font-mono tracking-wider uppercase"
              placeholder="AIMS-2026-WEB-A1B2C3D4"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required
            />
          </div>
          <button type="submit" disabled={!code.trim()} className="btn btn-primary w-full justify-center">
            Verify Certificate
          </button>
        </form>

        <p className="text-xs text-slate-700 mt-6">
          Example: <code className="text-slate-600">AIMS-2026-WEB-A1B2C3D4</code>
        </p>
      </div>
    </div>
  );
}
