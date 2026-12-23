"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

interface Program {
  id: string;
  slug: string;
  title: string;
  trackName: string;
  tier: string;
  durationWeeks: number;
  priceInr: number;
  originalPriceInr?: number;
}

export default function CheckoutPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const [program, setProgram] = useState<Program | null>(null);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [discountPct, setDiscountPct] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [user, setUser] = useState<{ name: string } | null>(null);

  useEffect(() => {
    fetch(`/api/programs/${slug}`)
      .then((r) => r.json())
      .then(setProgram)
      .catch(() => {});
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then(setUser)
      .catch(() => {});
  }, [slug]);

  const finalPrice = program
    ? Math.round(program.priceInr * (1 - discountPct / 100))
    : 0;

  async function handleCheckout() {
    if (!user) { router.push(`/login?next=/checkout/${slug}`); return; }
    setStatus("loading");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ programSlug: slug, promoCode: promoApplied ? promoCode : undefined }),
      });
      const data = await res.json();
      if (!res.ok) { setErrorMsg(data.error); setStatus("error"); return; }

      if (data.sandboxMode) {
        // Sandbox: immediately verify
        const verifyRes = await fetch("/api/payments/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId: data.orderId,
            gateway: "sandbox",
          }),
        });
        const verifyData = await verifyRes.json();
        if (!verifyRes.ok) { setErrorMsg(verifyData.error); setStatus("error"); return; }
        setStatus("success");
        setTimeout(() => router.push("/dashboard"), 2000);
      } else {
        // Razorpay flow (production)
        setErrorMsg("Razorpay integration: configure keys in .env to use live payments.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Payment failed. Please try again.");
      setStatus("error");
    }
  }

  async function applyPromo() {
    if (!promoCode.trim()) return;
    // Validate via checkout endpoint preview (we do it on actual checkout)
    // For UX, just show optimistic discount
    const known: Record<string, number> = { AIMS25: 25, EARLYBIRD: 15 };
    const pct = known[promoCode.toUpperCase()];
    if (pct) {
      setDiscountPct(pct);
      setPromoApplied(true);
    } else {
      setErrorMsg("Invalid or expired promo code.");
    }
  }

  if (!program) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-slate-400">Loading...</div>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-mesh">
        <div className="card card-elevated p-10 text-center max-w-sm w-full">
          <div className="w-16 h-16 rounded-full bg-green-500/10 text-green-400 flex items-center justify-center mx-auto mb-5">
            <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h2 className="text-white font-bold mb-2">Enrollment confirmed!</h2>
          <p className="text-slate-400 text-sm mb-6">
            You&apos;re now enrolled in <strong className="text-white">{program.title}</strong>.
            Redirecting to your dashboard...
          </p>
          <Link href="/dashboard" className="btn btn-primary w-full justify-center">
            Go to dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-mesh relative">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="wrap relative max-w-xl mx-auto">
        <Link href={`/internships/${slug}`} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 mb-8 transition-colors">
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Back to program
        </Link>

        <div className="card card-elevated p-8 space-y-6">
          <h1 className="text-white text-xl font-bold">Complete enrollment</h1>

          {/* Program summary */}
          <div className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-5">
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="text-xs text-slate-500 mb-1">{program.trackName}</div>
                <div className="text-white font-semibold">{program.title}</div>
                <div className="text-xs text-slate-500 mt-1">{program.durationWeeks}-week program · {program.tier} tier</div>
              </div>
              <div className="text-right">
                {program.originalPriceInr && (
                  <div className="text-xs text-slate-600 line-through">₹{program.originalPriceInr.toLocaleString("en-IN")}</div>
                )}
                <div className="text-white font-bold text-lg">₹{program.priceInr.toLocaleString("en-IN")}</div>
              </div>
            </div>
          </div>

          {/* Promo code */}
          <div>
            <label className="label">Promo code</label>
            <div className="flex gap-2">
              <input
                className="input flex-1"
                placeholder="e.g. AIMS25"
                value={promoCode}
                onChange={(e) => { setPromoCode(e.target.value); setPromoApplied(false); setDiscountPct(0); setErrorMsg(""); }}
                disabled={promoApplied}
              />
              <button
                onClick={applyPromo}
                disabled={promoApplied || !promoCode.trim()}
                className="btn btn-secondary btn-sm shrink-0"
              >
                {promoApplied ? "✓ Applied" : "Apply"}
              </button>
            </div>
            {promoApplied && (
              <p className="text-green-400 text-xs mt-1.5">
                🎉 {discountPct}% discount applied!
              </p>
            )}
          </div>

          {/* Price breakdown */}
          <div className="border-t border-white/[0.07] pt-5 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Program price</span>
              <span className="text-slate-300">₹{program.priceInr.toLocaleString("en-IN")}</span>
            </div>
            {discountPct > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-green-400">Discount ({discountPct}%)</span>
                <span className="text-green-400">−₹{(program.priceInr - finalPrice).toLocaleString("en-IN")}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-base pt-2 border-t border-white/[0.07]">
              <span className="text-white">Total</span>
              <span className="text-white">₹{finalPrice.toLocaleString("en-IN")}</span>
            </div>
          </div>

          {!user && (
            <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 text-sm text-amber-300">
              <strong>Sign in required.</strong>{" "}
              <Link href="/login" className="underline hover:text-amber-200">Sign in</Link> or{" "}
              <Link href="/register" className="underline hover:text-amber-200">create an account</Link> to enroll.
            </div>
          )}

          {status === "error" && (
            <p className="form-error">{errorMsg}</p>
          )}

          <button
            onClick={handleCheckout}
            disabled={status === "loading"}
            className="btn btn-primary w-full justify-center btn-lg"
          >
            {status === "loading" ? "Processing..." : `Pay ₹${finalPrice.toLocaleString("en-IN")} & Enroll`}
          </button>

          <p className="text-xs text-slate-600 text-center">
            🔒 Secure · Instant enrollment · 7-day refund policy
          </p>
          <p className="text-xs text-cyan-500/60 text-center">
            Running in sandbox mode — no real payment required
          </p>
        </div>
      </div>
    </div>
  );
}
