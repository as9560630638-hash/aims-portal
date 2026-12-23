import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ code: string }>;
}

export default async function VerifyCertPage({ params }: Props) {
  const { code } = await params;
  const upperCode = code.toUpperCase();

  const cert = await prisma.certificate.findUnique({
    where: { code: upperCode },
    include: {
      user: { select: { name: true, college: true } },
      enrollment: {
        include: {
          program: { select: { title: true, trackName: true, durationWeeks: true } },
        },
      },
    },
  });

  if (!cert) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16 pb-10 px-4 bg-mesh relative">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="w-full max-w-md relative z-10 text-center">
          <div className="relative w-16 h-16 mx-auto mb-6">
            <Image src="/assets/img/cert-seal.png" alt="AIMS seal" fill className="object-contain opacity-40" />
          </div>
          <div className="card card-elevated p-10">
            <div className="text-red-400 text-4xl mb-4">✗</div>
            <h1 className="text-white text-xl font-bold mb-2">Certificate Not Found</h1>
            <p className="text-slate-400 text-sm mb-6">
              The code <code className="text-slate-300 bg-white/[0.06] px-1.5 py-0.5 rounded">{upperCode}</code> does
              not match any certificate in our records.
            </p>
            <Link href="/verify" className="btn btn-primary justify-center w-full">
              Try Another Code
            </Link>
          </div>
          <p className="text-xs text-slate-700 mt-6">
            If you believe this is an error, contact{" "}
            <a href="mailto:info@anandinfomedia.com" className="text-slate-600 hover:text-slate-400 transition-colors">
              info@anandinfomedia.com
            </a>
          </p>
        </div>
      </div>
    );
  }

  const issuedDate = new Date(cert.issuedAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const trackLabel = cert.enrollment.program.trackName;
  const programTitle = cert.enrollment.program.title;
  const duration = cert.enrollment.program.durationWeeks;

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 pb-10 px-4 bg-mesh relative">
      <div className="absolute inset-0 bg-grid opacity-50" />

      <div className="w-full max-w-2xl relative z-10">
        {/* Valid banner */}
        <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/25 rounded-xl px-5 py-3.5 mb-6">
          <div className="w-7 h-7 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" fill="none" stroke="#4ade80" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>
          <div>
            <div className="text-green-400 font-semibold text-sm">Certificate Verified</div>
            <div className="text-green-500/70 text-xs">This certificate is authentic and issued by AIMS.</div>
          </div>
          <div className="ml-auto text-xs text-slate-600 font-mono">{upperCode}</div>
        </div>

        {/* Certificate card */}
        <div className="card card-elevated overflow-hidden">
          {/* Top accent stripe */}
          <div className="h-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-cyan-500" />

          <div className="p-8 md:p-12">
            {/* Header */}
            <div className="flex items-start justify-between mb-10">
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 flex-shrink-0">
                  <Image src="/assets/img/cert-seal.png" alt="AIMS seal" fill className="object-contain" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-widest mb-0.5">Certificate of Completion</div>
                  <div className="text-white font-bold text-lg">Anand Info Media Solutions</div>
                  <div className="text-xs text-slate-500">Engineering Studio &amp; Internship Academy</div>
                </div>
              </div>
              <div className={`badge text-xs ${trackLabel.toLowerCase().includes("ai") ? "badge-indigo" : "badge-cyan"}`}>
                {trackLabel}
              </div>
            </div>

            {/* Main content */}
            <div className="text-center mb-10">
              <p className="text-slate-400 text-sm mb-3">This certifies that</p>
              <h1 className="text-white text-3xl md:text-4xl font-bold mb-4 text-gradient">
                {cert.user.name}
              </h1>
              {cert.user.college && (
                <p className="text-slate-500 text-sm mb-4">{cert.user.college}</p>
              )}
              <p className="text-slate-400 text-sm">
                has successfully completed the
              </p>
              <h2 className="text-cyan-400 text-xl font-semibold mt-2 mb-1">{programTitle}</h2>
              <p className="text-slate-500 text-sm">
                {duration}-week intensive internship program
              </p>
            </div>

            {/* Score (if any) */}
            {cert.grade && (
              <div className="flex justify-center mb-8">
                <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl px-8 py-4 text-center">
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Final Score</div>
                  <div className="text-cyan-400 text-3xl font-bold">{cert.grade}</div>
                </div>
              </div>
            )}

            {/* Divider */}
            <div className="border-t border-white/[0.06] my-8" />

            {/* Meta row */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div>
                <div className="text-xs text-slate-600 uppercase tracking-wider mb-1">Issue Date</div>
                <div className="text-white text-sm font-medium">{issuedDate}</div>
              </div>
              <div>
                <div className="text-xs text-slate-600 uppercase tracking-wider mb-1">Certificate ID</div>
                <div className="text-white text-sm font-mono">{upperCode}</div>
              </div>
              <div className="col-span-2 md:col-span-1">
                <div className="text-xs text-slate-600 uppercase tracking-wider mb-1">Issued By</div>
                <div className="text-white text-sm font-medium">AIMS — aimsportal.com</div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-white/[0.02] border-t border-white/[0.05] px-8 md:px-12 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-600">
              Verified on {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
            </p>
            <div className="flex gap-3">
              <Link href="/verify" className="btn btn-secondary btn-sm">
                Verify Another
              </Link>
              <Link href="/internships" className="btn btn-primary btn-sm">
                Our Programs
              </Link>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-slate-700 mt-6">
          Questions?{" "}
          <a href="mailto:info@anandinfomedia.com" className="text-slate-600 hover:text-slate-400 transition-colors">
            info@anandinfomedia.com
          </a>{" "}
          · +91 9034524029
        </p>
      </div>
    </div>
  );
}
