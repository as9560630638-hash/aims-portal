import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminPage() {
  await requireAdmin();

  const [
    studentCount,
    activeEnrollments,
    pendingSubmissions,
    newInquiries,
    totalRevenue,
    certCount,
  ] = await Promise.all([
    prisma.user.count({ where: { role: "STUDENT" } }),
    prisma.enrollment.count({ where: { status: "ACTIVE" } }),
    prisma.projectSubmission.count({ where: { status: "SUBMITTED" } }),
    prisma.inquiry.count({ where: { status: "NEW" } }),
    prisma.order.aggregate({
      where: { status: "PAID" },
      _sum: { amountInr: true },
    }),
    prisma.certificate.count(),
  ]);

  const recentSubmissions = await prisma.projectSubmission.findMany({
    take: 5,
    where: { status: "SUBMITTED" },
    include: {
      user: { select: { name: true, email: true } },
      requirement: {
        include: { program: { select: { title: true, trackName: true } } },
      },
    },
    orderBy: { submittedAt: "desc" },
  });

  const recentInquiries = await prisma.inquiry.findMany({
    take: 5,
    where: { status: "NEW" },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="pt-20 pb-16 min-h-screen bg-[#080E1A]">
      <div className="wrap py-8">
        <div className="mb-8">
          <div className="badge badge-indigo mb-3">Admin Panel</div>
          <h1 className="text-white text-2xl font-bold">AIMS Portal Admin</h1>
          <p className="text-slate-400 text-sm">Anand Info Media Solutions Pvt Ltd</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          {[
            { label: "Students", value: studentCount, color: "cyan" },
            { label: "Active enrollments", value: activeEnrollments, color: "green" },
            { label: "Pending reviews", value: pendingSubmissions, color: "amber" },
            { label: "New inquiries", value: newInquiries, color: "indigo" },
            { label: "Revenue (₹)", value: `${((totalRevenue._sum.amountInr ?? 0) / 1000).toFixed(0)}K`, color: "cyan" },
            { label: "Certificates", value: certCount, color: "amber" },
          ].map((s) => (
            <div key={s.label} className="card p-4 text-center">
              <div className={`text-2xl font-bold mb-1 ${
                s.color === "cyan" ? "text-cyan-400" :
                s.color === "green" ? "text-green-400" :
                s.color === "amber" ? "text-amber-400" : "text-indigo-400"
              }`}>{s.value}</div>
              <div className="text-xs text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Quick nav */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            {
              href: "/admin/students",
              label: "Manage Students",
              desc: "View enrollments & payments",
              icon: (
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              ),
            },
            {
              href: "/admin/submissions",
              label: "Review Projects",
              desc: `${pendingSubmissions} pending reviews`,
              icon: (
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              ),
            },
            {
              href: "/admin/inquiries",
              label: "Inquiries",
              desc: `${newInquiries} unread inquiries`,
              icon: (
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <polyline points="22,4 12,13 2,4" />
                </svg>
              ),
            },
            {
              href: "/certifications",
              label: "Certificates",
              desc: `${certCount} issued`,
              icon: (
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
                </svg>
              ),
            },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="card p-5 group" style={{ "--hover-border": "rgba(6,182,212,0.2)" } as React.CSSProperties}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-4" style={{ background: "var(--accent-muted)", color: "var(--accent)" }}>
                {l.icon}
              </div>
              <div className="text-sm font-semibold mb-1 group-hover:text-cyan-400 transition-colors" style={{ color: "var(--text-primary)" }}>{l.label}</div>
              <div className="text-xs" style={{ color: "var(--text-muted)" }}>{l.desc}</div>
            </Link>
          ))}
        </div>

        {/* Two-column: submissions + inquiries */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Pending submissions */}
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-white font-semibold">Projects awaiting review</h2>
              <Link href="/admin/submissions" className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
                View all →
              </Link>
            </div>
            {recentSubmissions.length === 0 ? (
              <div className="card p-6 text-center text-slate-500 text-sm">No pending reviews</div>
            ) : (
              <div className="space-y-3">
                {recentSubmissions.map((s) => (
                  <div key={s.id} className="card p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-white text-sm font-medium">{s.user.name}</div>
                        <div className="text-xs text-slate-500">{s.requirement.program.trackName}</div>
                      </div>
                      <span className="badge badge-indigo text-xs">Review</span>
                    </div>
                    <p className="text-xs text-slate-400 mb-3">{s.requirement.title}</p>
                    <Link href={`/admin/submissions?id=${s.id}`} className="btn btn-secondary btn-sm w-full justify-center text-xs">
                      Review submission
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* New inquiries */}
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-white font-semibold">New inquiries</h2>
              <Link href="/admin/inquiries" className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
                View all →
              </Link>
            </div>
            {recentInquiries.length === 0 ? (
              <div className="card p-6 text-center text-slate-500 text-sm">No new inquiries</div>
            ) : (
              <div className="space-y-3">
                {recentInquiries.map((inq) => (
                  <div key={inq.id} className="card p-4">
                    <div className="flex items-start justify-between mb-1">
                      <div className="text-white text-sm font-medium">{inq.name}</div>
                      <span className="badge badge-cyan text-xs">New</span>
                    </div>
                    <div className="text-xs text-slate-500 mb-1">{inq.email} · {inq.phone}</div>
                    {inq.subject && <div className="text-xs text-slate-400 mb-1">{inq.subject}</div>}
                    <p className="text-xs text-slate-500 line-clamp-2">{inq.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
