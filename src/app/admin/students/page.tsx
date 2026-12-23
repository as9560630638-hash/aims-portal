import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function StudentsPage() {
  await requireAdmin();

  const students = await prisma.user.findMany({
    where: { role: "STUDENT" },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      college: true,
      createdAt: true,
      enrollments: {
        select: {
          id: true,
          status: true,
          program: { select: { title: true, trackName: true } },
          order: { select: { amountInr: true, status: true } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="pt-20 pb-16 min-h-screen bg-[#080E1A]">
      <div className="wrap py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/admin" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 mb-3 transition-colors">
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
              Admin
            </Link>
            <h1 className="text-white text-2xl font-bold">{students.length} Students</h1>
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.07]">
                  {["Name", "Email", "College", "Enrollments", "Revenue", "Joined"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3.5">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.map((s) => {
                  const revenue = s.enrollments
                    .filter((e) => e.order?.status === "PAID")
                    .reduce((sum, e) => sum + (e.order?.amountInr ?? 0), 0);
                  return (
                    <tr key={s.id} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="text-white text-sm font-medium">{s.name}</div>
                        <div className="text-xs text-slate-500">{s.phone}</div>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-slate-400">{s.email}</td>
                      <td className="px-5 py-3.5 text-sm text-slate-400">{s.college ?? "—"}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex flex-col gap-1">
                          {s.enrollments.length === 0 ? (
                            <span className="text-xs text-slate-600">None</span>
                          ) : s.enrollments.map((e) => (
                            <span key={e.id} className="text-xs flex items-center gap-1.5">
                              <span className={`w-1.5 h-1.5 rounded-full inline-block ${e.status === "ACTIVE" ? "bg-green-400" : e.status === "COMPLETED" ? "bg-cyan-400" : "bg-slate-500"}`} />
                              {e.program.title}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-green-400 font-medium">
                        {revenue > 0 ? `₹${revenue.toLocaleString("en-IN")}` : "—"}
                      </td>
                      <td className="px-5 py-3.5 text-xs text-slate-500">
                        {new Date(s.createdAt).toLocaleDateString("en-IN")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
