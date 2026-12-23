import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function CertificatesPage() {
  const session = await requireAuth();

  const certificates = await prisma.certificate.findMany({
    where: { userId: session.userId },
    include: {
      enrollment: {
        include: {
          program: { select: { title: true, trackName: true, durationWeeks: true } },
        },
      },
    },
    orderBy: { issuedAt: "desc" },
  });

  return (
    <div className="pt-20 pb-16 min-h-screen bg-[#080E1A]">
      <div className="wrap py-8 max-w-3xl">
        <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 mb-6 transition-colors">
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Dashboard
        </Link>

        <h1 className="text-white text-2xl font-bold mb-2">My Certificates</h1>
        <p className="text-slate-400 text-sm mb-8">
          Every certificate is publicly verifiable at <code className="text-cyan-400">/verify/[code]</code>
        </p>

        {certificates.length === 0 ? (
          <div className="card p-10 text-center">
            <div className="w-14 h-14 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto mb-4">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <h3 className="text-white font-semibold mb-2">No certificates yet</h3>
            <p className="text-slate-400 text-sm mb-6">
              Complete all required projects in an internship to earn your certificate.
            </p>
            <Link href="/dashboard/projects" className="btn btn-primary">Go to projects</Link>
          </div>
        ) : (
          <div className="space-y-6">
            {certificates.map((cert) => (
              <div key={cert.id} className="card card-elevated overflow-hidden">
                {/* Certificate preview */}
                <div className="relative bg-[#050A14] p-8 text-center border-b border-white/[0.07]">
                  <div className="absolute inset-0 bg-grid opacity-20" />
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-indigo-500" />
                  <div className="relative">
                    <div className="relative w-16 h-16 mx-auto mb-4">
                      <Image src="/assets/img/cert-seal.png" alt="AIMS seal" fill className="object-contain" />
                    </div>
                    <div className="text-xs text-slate-500 uppercase tracking-widest mb-1">
                      Anand Info Media Solutions Pvt Ltd
                    </div>
                    <div className="text-white font-bold text-lg mb-1">Certificate of Internship Completion</div>
                    <div className="text-slate-400 text-sm mb-3">This certifies that</div>
                    <div className="text-xl font-bold text-gradient mb-1">{session.name}</div>
                    <div className="text-slate-300 text-sm mb-4">
                      has completed the{" "}
                      <span className="text-white font-semibold">{cert.enrollment.program.title}</span> track
                    </div>
                    <code className="text-cyan-400 font-mono text-sm bg-cyan-500/5 px-3 py-1 rounded">
                      {cert.code}
                    </code>
                  </div>
                </div>

                {/* Actions */}
                <div className="p-5 flex flex-wrap gap-3 justify-between items-center">
                  <div className="text-xs text-slate-500">
                    Issued {new Date(cert.issuedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/verify/${cert.code}`} className="btn btn-secondary btn-sm">
                      Public verify link
                    </Link>
                    <button
                      onClick={() => navigator.clipboard.writeText(`${window.location.origin}/verify/${cert.code}`)}
                      className="btn btn-primary btn-sm"
                    >
                      Copy link
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
