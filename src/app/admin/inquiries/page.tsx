import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function InquiriesPage() {
  await requireAdmin();

  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  const statusColors: Record<string, string> = {
    NEW: "badge-cyan",
    SEEN: "badge-indigo",
    REPLIED: "badge-green",
    CLOSED: "text-slate-600 bg-white/[0.03] border-white/[0.07]",
  };

  return (
    <div className="pt-20 pb-16 min-h-screen bg-[#080E1A]">
      <div className="wrap py-8 max-w-4xl">
        <Link href="/admin" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 mb-6 transition-colors">
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Admin
        </Link>
        <h1 className="text-white text-2xl font-bold mb-8">{inquiries.length} Inquiries</h1>

        {inquiries.length === 0 ? (
          <div className="card p-10 text-center text-slate-500">No inquiries yet</div>
        ) : (
          <div className="space-y-4">
            {inquiries.map((inq) => (
              <div key={inq.id} className="card p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="text-white font-semibold">{inq.name}</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      <a href={`mailto:${inq.email}`} className="hover:text-cyan-400 transition-colors">{inq.email}</a>
                      {" · "}
                      <a href={`tel:${inq.phone}`} className="hover:text-cyan-400 transition-colors">{inq.phone}</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`badge text-xs ${statusColors[inq.status] ?? "badge-cyan"}`}>
                      {inq.status}
                    </span>
                    <span className="text-xs text-slate-600">
                      {new Date(inq.createdAt).toLocaleDateString("en-IN")}
                    </span>
                  </div>
                </div>
                {inq.subject && (
                  <div className="text-xs font-medium text-cyan-400 mb-2">{inq.subject}</div>
                )}
                <p className="text-slate-400 text-sm leading-relaxed">{inq.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
