import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Certifications — Verifiable AIMS Certificates",
  description:
    "Every AIMS certificate is publicly verifiable. See what certificates we issue and how recruiters can verify them online.",
};

const certificates = [
  {
    id: "completion",
    title: "Certificate of Internship Completion",
    desc: "Issued after completing all required tutorials and earning mentor approval on all mandatory projects for your enrolled track.",
    color: "cyan",
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10"/><polyline points="20 6 9 17 4 12"/>
      </svg>
    ),
  },
  {
    id: "capstone",
    title: "Capstone Distinction Badge",
    desc: "Awarded for exceptional project scores in the Capstone tier. Signals production-level engineering capability to employers.",
    color: "indigo",
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
  },
  {
    id: "verify",
    title: "Public Verification URL",
    desc: "Every certificate includes a unique code (e.g., AIMS-2026-WEB-A1B2C3D4). Anyone can verify it at /verify/[code] — no account needed.",
    color: "amber",
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
  },
];

export default function CertificationsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="wrap relative">
          <div className="badge badge-amber mb-5">Verifiable Certificates</div>
          <h1 className="text-white max-w-3xl mb-5">
            Certificates your recruiter can{" "}
            <span className="text-gradient">actually verify</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mb-10">
            Every AIMS certificate includes a public verification URL. No PDF-only
            credentials. No trust-me-bro certificates. A recruiter types in the code
            and sees your name, track, completion date, and approved project titles.
          </p>
          <Link href="/verify" className="btn btn-primary btn-lg">
            Verify a certificate
          </Link>
        </div>
      </section>

      {/* Certificate types */}
      <section className="section-pad bg-[#080E1A]">
        <div className="wrap">
          <h2 className="text-white mb-10 text-center">What we issue</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {certificates.map((c) => (
              <div key={c.id} className="card p-7 text-center">
                <div className={`w-14 h-14 rounded-xl mx-auto mb-5 flex items-center justify-center ${
                  c.color === "cyan" ? "bg-cyan-500/10 text-cyan-400" :
                  c.color === "indigo" ? "bg-indigo-500/10 text-indigo-400" :
                  "bg-amber-500/10 text-amber-400"
                }`}>
                  {c.icon}
                </div>
                <h3 className="text-white font-semibold mb-3">{c.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate specimen */}
      <section className="section-pad">
        <div className="wrap">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="badge badge-cyan mb-5">Certificate Specimen</div>
              <h2 className="text-white mb-5">Here&apos;s what your certificate looks like</h2>
              <p className="text-slate-400 leading-relaxed mb-6">
                Each certificate is rendered with your name, the program title,
                completion date, your verified project titles, and a unique code that
                resolves to a live verification page at{" "}
                <code className="text-cyan-400">aimsportal.com/verify/[code]</code>.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  "Student full name & college",
                  "Track name and program tier",
                  "Completion date",
                  "Approved project titles",
                  "Unique verification code",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-slate-300">
                    <div className="w-5 h-5 rounded-full bg-cyan-500/15 flex items-center justify-center shrink-0">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    {item}
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                <Link href="/internships" className="btn btn-primary">Enroll to earn one</Link>
                <Link href="/verify" className="btn btn-secondary">Verify a code</Link>
              </div>
            </div>

            {/* Cert mockup */}
            <div className="relative">
              <div className="card card-elevated p-8 text-center relative overflow-hidden">
                {/* Background texture */}
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500" />

                <div className="relative">
                  <div className="relative w-20 h-20 mx-auto mb-6">
                    <Image
                      src="/assets/img/cert-seal.png"
                      alt="AIMS certification seal"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-xs text-slate-500 uppercase tracking-widest mb-2">
                    Anand Info Media Solutions Pvt Ltd
                  </div>
                  <h3 className="text-white text-xl font-bold mb-1">Certificate of Internship Completion</h3>
                  <div className="text-xs text-slate-500 mb-6">This certifies that</div>
                  <div className="text-2xl font-bold text-gradient mb-1">Priya Sharma</div>
                  <div className="text-sm text-slate-400 mb-5">IIT Delhi</div>
                  <div className="text-sm text-slate-300 mb-6">
                    has successfully completed the{" "}
                    <span className="text-white font-semibold">Full-Stack Next.js & Cloud</span>{" "}
                    internship track
                  </div>
                  <div className="flex justify-between items-end text-xs text-slate-600">
                    <div>Jan 2026</div>
                    <code className="text-cyan-400 font-mono">AIMS-2026-WEB-A1B2C3D4</code>
                    <div>8 weeks</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to verify */}
      <section className="section-pad bg-[#080E1A]">
        <div className="wrap text-center">
          <h2 className="text-white mb-4">How verification works</h2>
          <p className="text-slate-400 max-w-xl mx-auto mb-12">
            Three steps. No account needed. Works on any device.
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              { step: "01", title: "Find the code", desc: "The certificate has a unique code like AIMS-2026-WEB-XXXXXXXX printed at the bottom." },
              { step: "02", title: "Visit /verify/[code]", desc: "Go to aimsportal.com/verify/[code] — or use the form at /verify to enter the code." },
              { step: "03", title: "See the results", desc: "Student name, track, completion date, and approved project titles are displayed instantly." },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="text-4xl font-black text-gradient mb-3">{item.step}</div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/verify" className="btn btn-primary btn-lg">
              Try the verifier
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
