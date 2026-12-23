import { redirect } from "next/navigation";
import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const session = await requireAuth();

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: {
      name: true,
      email: true,
      college: true,
      enrollments: {
        include: {
          program: { select: { title: true, trackName: true, durationWeeks: true, trackSlug: true } },
          order: { select: { amountInr: true, status: true, createdAt: true } },
        },
        orderBy: { createdAt: "desc" },
      },
      certificates: {
        orderBy: { issuedAt: "desc" },
      },
    },
  });

  if (!user) redirect("/login");

  const activeEnrollments = user.enrollments.filter((e) => e.status === "ACTIVE");
  const completedEnrollments = user.enrollments.filter((e) => e.status === "COMPLETED");

  return (
    <div className="pt-20 pb-16 min-h-screen bg-[#080E1A]">
      <div className="wrap py-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-white text-2xl font-bold mb-1">
            Welcome back, {user.name.split(" ")[0]}
          </h1>
          <p className="text-slate-400 text-sm">{user.email}{user.college ? ` · ${user.college}` : ""}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Active enrollments", value: activeEnrollments.length, color: "cyan" },
            { label: "Completed", value: completedEnrollments.length, color: "green" },
            { label: "Certificates", value: user.certificates.length, color: "amber" },
            { label: "Total enrolled", value: user.enrollments.length, color: "indigo" },
          ].map((s) => (
            <div key={s.label} className="card p-5">
              <div className={`text-2xl font-bold mb-1 ${
                s.color === "cyan" ? "text-cyan-400" :
                s.color === "green" ? "text-green-400" :
                s.color === "amber" ? "text-amber-400" : "text-indigo-400"
              }`}>{s.value}</div>
              <div className="text-xs text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>

        {/* No enrollments */}
        {user.enrollments.length === 0 && (
          <div className="card p-10 text-center mb-10">
            <div className="w-14 h-14 rounded-full bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto mb-4">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
            </div>
            <h3 className="text-white font-semibold mb-2">No enrollments yet</h3>
            <p className="text-slate-400 text-sm mb-6">Pick an internship track and start building real projects.</p>
            <Link href="/internships" className="btn btn-primary">Browse internship tracks</Link>
          </div>
        )}

        {/* Active Enrollments */}
        {activeEnrollments.length > 0 && (
          <div className="mb-10">
            <h2 className="text-white font-semibold text-lg mb-5">Active Internships</h2>
            <div className="grid md:grid-cols-2 gap-5">
              {activeEnrollments.map((e) => (
                <div key={e.id} className="card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="badge badge-green text-xs mb-2">Active</span>
                      <h3 className="text-white font-semibold">{e.program.title}</h3>
                      <p className="text-slate-400 text-xs mt-1">{e.program.trackName} · {e.program.durationWeeks} weeks</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Link href={`/tutorials/${e.program.trackSlug}`} className="btn btn-secondary btn-sm flex-1 justify-center">
                      Tutorials
                    </Link>
                    <Link href="/dashboard/projects" className="btn btn-primary btn-sm flex-1 justify-center">
                      Projects
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certificates */}
        {user.certificates.length > 0 && (
          <div className="mb-10">
            <h2 className="text-white font-semibold text-lg mb-5">Your Certificates</h2>
            <div className="grid md:grid-cols-2 gap-5">
              {user.certificates.map((cert) => (
                <div key={cert.id} className="card p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm">{cert.programTitle}</h3>
                      <p className="text-slate-400 text-xs">{cert.trackName}</p>
                    </div>
                  </div>
                  <code className="text-xs text-cyan-400 font-mono bg-cyan-500/5 px-2 py-1 rounded block mb-3">
                    {cert.code}
                  </code>
                  <div className="flex gap-2">
                    <Link href={`/verify/${cert.code}`} className="btn btn-secondary btn-sm flex-1 justify-center">
                      Verify
                    </Link>
                    <Link href="/dashboard/certificates" className="btn btn-primary btn-sm flex-1 justify-center">
                      View
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick links */}
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { href: "/tutorials", label: "Browse tutorials", icon: "📚" },
            { href: "/dashboard/projects", label: "My projects", icon: "🛠" },
            { href: "/internships", label: "Enroll in more", icon: "➕" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="card p-5 flex items-center gap-3 group hover:border-cyan-500/25">
              <span className="text-2xl">{l.icon}</span>
              <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">{l.label}</span>
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="ml-auto text-slate-600 group-hover:text-cyan-400 transition-colors"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
