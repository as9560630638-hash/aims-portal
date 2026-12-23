import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const program = await prisma.program.findUnique({ where: { slug } });
  if (!program) return { title: "Not Found" };
  return {
    title: `${program.title} Internship`,
    description: program.description,
  };
}

export async function generateStaticParams() {
  const programs = await prisma.program.findMany({ select: { slug: true } });
  return programs.map((p) => ({ slug: p.slug }));
}

export default async function ProgramDetailPage({ params }: Params) {
  const { slug } = await params;
  const raw = await prisma.program.findUnique({
    where: { slug, isActive: true },
    include: { projects: { orderBy: { order: "asc" } } },
  });
  if (!raw) notFound();

  const program = {
    ...raw,
    highlights: JSON.parse(raw.highlights) as string[],
    syllabus: JSON.parse(raw.syllabus) as Array<{ module: string; topics: string[] }>,
    techStack: JSON.parse(raw.techStack) as string[],
    projects: raw.projects.map((pr) => ({
      ...pr,
      rubric: JSON.parse(pr.rubric) as string[],
    })),
  };

  const isAI = program.trackSlug === "ai-ml";
  const heroImg = isAI
    ? "/assets/img/track-ai-ml.webp"
    : "/assets/img/track-web-dev.webp";

  const savings = program.originalPriceInr
    ? Math.round(((program.originalPriceInr - program.priceInr) / program.originalPriceInr) * 100)
    : null;

  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-0 relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh" />
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="wrap relative z-10 pt-8">
          <Link href="/internships" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 mb-6 transition-colors">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            All tracks
          </Link>

          <div className="grid lg:grid-cols-5 gap-10 items-start pb-16">
            <div className="lg:col-span-3">
              <div className="flex flex-wrap gap-2 mb-5">
                <span className={`badge ${isAI ? "badge-indigo" : "badge-cyan"}`}>{program.trackName}</span>
                <span className="badge badge-amber">{program.tier}</span>
                <span className="badge" style={{background:"rgba(255,255,255,0.05)",color:"#94a3b8",border:"1px solid rgba(255,255,255,0.1)"}}>
                  {program.durationWeeks} weeks
                </span>
              </div>
              <h1 className="text-white mb-4">{program.title}</h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">{program.description}</p>

              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {program.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-cyan-500/15 flex items-center justify-center shrink-0 mt-0.5">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    <span className="text-sm text-slate-300">{h}</span>
                  </div>
                ))}
              </div>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2">
                {program.techStack.map((t) => (
                  <span key={t} className="text-xs px-3 py-1.5 rounded-full bg-white/[0.05] text-slate-400 border border-white/[0.08] font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Enroll card */}
            <div className="lg:col-span-2">
              <div className="card card-elevated p-6 sticky top-24">
                <div className="relative h-32 rounded-lg overflow-hidden mb-5">
                  <Image src={heroImg} alt={program.title} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/70 to-transparent" />
                </div>

                <div className="mb-5">
                  {program.originalPriceInr && (
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm text-slate-600 line-through">₹{program.originalPriceInr.toLocaleString("en-IN")}</span>
                      {savings && <span className="text-xs text-green-400 font-semibold">{savings}% off</span>}
                    </div>
                  )}
                  <div className="text-3xl font-bold text-white mb-0.5">
                    ₹{program.priceInr.toLocaleString("en-IN")}
                  </div>
                  <div className="text-sm text-slate-500">{program.durationWeeks}-week program</div>
                </div>

                {program.batchStart && (
                  <div className="flex items-center gap-2 mb-5 text-sm">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                    <span className="text-slate-400">Next batch: <span className="text-white font-medium">{new Date(program.batchStart).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span></span>
                  </div>
                )}

                <Link href={`/checkout/${program.slug}`} className="btn btn-primary w-full justify-center btn-lg mb-3">
                  Enroll & Pay Now
                </Link>
                <Link href="/contact" className="btn btn-secondary w-full justify-center btn-sm">
                  Ask a question first
                </Link>

                <p className="text-xs text-slate-600 text-center mt-4">
                  Secure payment · Promo codes accepted · Instant enrollment
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Syllabus */}
      <section className="section-pad bg-[#080E1A]">
        <div className="wrap">
          <h2 className="text-white mb-10">What you&apos;ll learn</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {program.syllabus.map((mod, i) => (
              <div key={mod.module} className="card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/10 text-cyan-400 text-sm font-bold flex items-center justify-center">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-white font-semibold">{mod.module}</h3>
                </div>
                <ul className="space-y-1.5">
                  {mod.topics.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-sm text-slate-400">
                      <span className="text-cyan-500 mt-0.5">›</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Required Projects */}
      {program.projects.length > 0 && (
        <section className="section-pad">
          <div className="wrap">
            <div className="mb-10">
              <div className="badge badge-amber mb-4">Mandatory Projects</div>
              <h2 className="text-white mb-3">Build & ship real projects to earn your certificate</h2>
              <p className="text-slate-400 max-w-2xl">
                Every project is reviewed by a mentor. You submit your GitHub repo
                and live demo — we review, grade, and either approve or request changes.
                All projects approved = certificate issued.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {program.projects.map((proj, i) => (
                <div key={proj.id} className="card p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 font-bold text-sm flex items-center justify-center shrink-0">
                      P{i + 1}
                    </div>
                    <h3 className="text-white font-semibold">{proj.title}</h3>
                  </div>
                  <p className="text-slate-400 text-sm mb-4">{proj.description}</p>
                  <div className="space-y-1.5">
                    {proj.rubric.map((r) => (
                      <div key={r} className="flex items-start gap-2 text-xs text-slate-500">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="3" className="mt-0.5 shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                        {r}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="section-pad bg-mesh relative">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="wrap relative text-center">
          <h2 className="text-white mb-4">Ready to enroll?</h2>
          <p className="text-slate-400 max-w-md mx-auto mb-8">
            Join the next cohort. Build the projects. Earn your certificate.
            Use promo code <code className="text-cyan-400">AIMS25</code> for 25% off.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href={`/checkout/${program.slug}`} className="btn btn-primary btn-lg">
              Enroll now — ₹{program.priceInr.toLocaleString("en-IN")}
            </Link>
            <Link href="/certifications" className="btn btn-secondary btn-lg">
              See certificates
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
