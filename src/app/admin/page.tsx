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
    <div className="pt-20 pb-16 min-h-screen" style={{ background: "var(--surface-base)" }}>
      <div className="wrap py-8">
        <div className="mb-8">
          <div className="badge badge-sky mb-3">Admin Panel</div>
          <h1 className="text-2xl font-black">AIMS Portal Admin</h1>
          <p className="text-sm" style={{ color: "var(--ink-muted)" }}>Anand Info Media Solutions Pvt Ltd</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          {[
            { label: "Students", value: studentCount, bg: "var(--mint)" },
            { label: "Active enrollments", value: activeEnrollments, bg: "var(--sky)" },
            { label: "Pending reviews", value: pendingSubmissions, bg: "var(--yellow)" },
            { label: "New inquiries", value: newInquiries, bg: "var(--pink)" },
            { label: "Revenue (₹)", value: `${((totalRevenue._sum.amountInr ?? 0) / 1000).toFixed(0)}K`, bg: "var(--mint)" },
            { label: "Certificates", value: certCount, bg: "var(--yellow)" },
          ].map((s) => (
            <div key={s.label} className="card p-4 text-center">
              <div className="text-2xl font-black mb-1" style={{ color: "var(--ink)" }}>{s.value}</div>
              <div className="text-xs font-semibold" style={{ color: "var(--ink-muted)" }}>{s.label}</div>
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
            <Link key={l.href} href={l.href} className="card p-5 group">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-4" style={{ background: "var(--surface-section)", color: "var(--ink)" }}>
                {l.icon}
              </div>
              <div className="text-sm font-bold mb-1 group-hover:opacity-70 transition-opacity" style={{ color: "var(--ink)" }}>{l.label}</div>
              <div className="text-xs" style={{ color: "var(--ink-muted)" }}>{l.desc}</div>
            </Link>
          ))}
        </div>

        {/* Two-column: submissions + inquiries */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Pending submissions */}
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-base">Projects awaiting review</h2>
              <Link href="/admin/submissions" className="text-xs font-bold transition-colors" style={{ color: "var(--ink-mid)" }}>
                View all →
              </Link>
            </div>
            {recentSubmissions.length === 0 ? (
              <div className="card p-6 text-center text-sm" style={{ color: "var(--ink-muted)" }}>No pending reviews</div>
            ) : (
              <div className="space-y-3">
                {recentSubmissions.map((s) => (
                  <div key={s.id} className="card p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-sm font-bold" style={{ color: "var(--ink)" }}>{s.user.name}</div>
                        <div className="text-xs" style={{ color: "var(--ink-muted)" }}>{s.requirement.program.trackName}</div>
                      </div>
                      <span className="badge badge-sky text-xs">Review</span>
                    </div>
                    <p className="text-xs mb-3" style={{ color: "var(--ink-mid)" }}>{s.requirement.title}</p>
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
              <h2 className="font-bold text-base">New inquiries</h2>
              <Link href="/admin/inquiries" className="text-xs font-bold transition-colors" style={{ color: "var(--ink-mid)" }}>
                View all →
              </Link>
            </div>
            {recentInquiries.length === 0 ? (
              <div className="card p-6 text-center text-sm" style={{ color: "var(--ink-muted)" }}>No new inquiries</div>
            ) : (
              <div className="space-y-3">
                {recentInquiries.map((inq) => (
                  <div key={inq.id} className="card p-4">
                    <div className="flex items-start justify-between mb-1">
                      <div className="text-sm font-bold" style={{ color: "var(--ink)" }}>{inq.name}</div>
                      <span className="badge badge-mint text-xs">New</span>
                    </div>
                    <div className="text-xs mb-1" style={{ color: "var(--ink-muted)" }}>{inq.email} · {inq.phone}</div>
                    {inq.subject && <div className="text-xs mb-1" style={{ color: "var(--ink-mid)" }}>{inq.subject}</div>}
                    <p className="text-xs line-clamp-2" style={{ color: "var(--ink-muted)" }}>{inq.message}</p>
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
