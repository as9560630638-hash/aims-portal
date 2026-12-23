import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Internship Tracks — Web Dev & AI/ML",
  description:
    "Choose from Web Development or AI & Machine Learning internship tracks. Transparent INR pricing, real projects, verifiable certificates.",
};

async function getPrograms() {
  try {
    const programs = await prisma.program.findMany({
      where: { isActive: true },
      orderBy: [{ trackSlug: "asc" }, { durationWeeks: "asc" }],
    });
    return programs.map((p) => ({
      ...p,
      highlights: JSON.parse(p.highlights) as string[],
      syllabus: JSON.parse(p.syllabus) as Array<{ module: string; topics: string[] }>,
      techStack: JSON.parse(p.techStack) as string[],
    }));
  } catch {
    return [];
  }
}

const tierColors: Record<string, string> = {
  Foundation: "badge-cyan",
  Pro: "badge-indigo",
  Capstone: "badge-amber",
};

export default async function InternshipsPage() {
  const programs = await getPrograms();
  const webPrograms = programs.filter((p) => p.trackSlug === "web-development");
  const aiPrograms = programs.filter((p) => p.trackSlug === "ai-ml");

  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="wrap relative">
          <div className="badge badge-cyan mb-5">Internship Tracks</div>
          <h1 className="text-white max-w-3xl mb-5">
            Engineering internships that actually{" "}
            <span className="text-gradient">get you hired</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mb-8">
            Two hands-on tracks. Real mentors. Production-grade projects.
            Every internship ends with a verified certificate your recruiter
            can check at a URL — not just a PDF.
          </p>
          <div className="flex flex-wrap gap-6 text-sm text-slate-400">
            {["INR pricing — no hidden fees", "Start any month", "Mentor code reviews", "Verifiable certificate"].map((f) => (
              <div key={f} className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                {f}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Web Dev Track */}
      <section className="section-pad" id="web-development">
        <div className="wrap">
          <div className="flex items-start gap-6 mb-10">
            <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
              <Image src="/assets/img/track-web-dev.webp" alt="Web Dev" fill className="object-cover" />
            </div>
            <div>
              <span className="badge badge-cyan mb-2">Web Development</span>
              <h2 className="text-white">Frontend, Full-Stack & Cloud Deployment</h2>
              <p className="text-slate-400 mt-2 max-w-2xl">
                From HTML fundamentals to deploying scalable Next.js applications on
                cloud infrastructure. Choose your depth with our three-tier system.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {webPrograms.map((p) => (
              <ProgramCard key={p.id} program={p} />
            ))}
          </div>
        </div>
      </section>

      {/* AI/ML Track */}
      <section className="section-pad bg-[#080E1A]" id="ai-ml">
        <div className="wrap">
          <div className="flex items-start gap-6 mb-10">
            <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
              <Image src="/assets/img/track-ai-ml.webp" alt="AI ML" fill className="object-cover" />
            </div>
            <div>
              <span className="badge badge-indigo mb-2">AI & Machine Learning</span>
              <h2 className="text-white">Applied ML, Deep Learning & LLM Engineering</h2>
              <p className="text-slate-400 mt-2 max-w-2xl">
                From Python data science basics to deploying production LLM applications
                with RAG pipelines and autonomous agents. Build AI products, not just notebooks.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {aiPrograms.map((p) => (
              <ProgramCard key={p.id} program={p} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad bg-mesh relative">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="wrap relative text-center">
          <h2 className="text-white mb-4">Not sure which track to pick?</h2>
          <p className="text-slate-400 max-w-lg mx-auto mb-8">
            Call our engineering desk or send an inquiry — we&apos;ll help you
            choose based on your background and goals.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn btn-primary">Get a recommendation</Link>
            <a href="tel:9034524029" className="btn btn-secondary">Call +91 9034524029</a>
          </div>
        </div>
      </section>
    </>
  );
}

type Program = {
  id: string;
  slug: string;
  title: string;
  tier: string;
  durationWeeks: number;
  priceInr: number;
  originalPriceInr?: number | null;
  description: string;
  highlights: string[];
  syllabus: Array<{ module: string; topics: string[] }>;
  techStack: string[];
};

function ProgramCard({ program: p }: { program: Program }) {
  const savings = p.originalPriceInr
    ? Math.round(((p.originalPriceInr - p.priceInr) / p.originalPriceInr) * 100)
    : null;

  return (
    <div className="card card-elevated p-6 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <span className={`badge ${tierColors[p.tier] ?? "badge-cyan"}`}>{p.tier}</span>
        {savings && (
          <span className="text-xs text-green-400 font-semibold">{savings}% off</span>
        )}
      </div>
      <h3 className="text-white font-bold mb-2 leading-snug">{p.title}</h3>
      <p className="text-slate-400 text-sm mb-4 flex-1">{p.description}</p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {p.techStack.slice(0, 4).map((t) => (
          <span key={t} className="text-xs px-2 py-0.5 rounded-md bg-white/[0.04] text-slate-500 border border-white/[0.06]">
            {t}
          </span>
        ))}
      </div>

      <div className="mb-5">
        {p.highlights.slice(0, 3).map((h) => (
          <div key={h} className="flex items-start gap-2 mb-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2.5" className="mt-0.5 shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
            <span className="text-xs text-slate-400">{h}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-white/[0.07] pt-5 mt-auto">
        <div className="flex items-center justify-between mb-4">
          <div>
            {p.originalPriceInr && (
              <div className="text-xs text-slate-600 line-through">
                ₹{p.originalPriceInr.toLocaleString("en-IN")}
              </div>
            )}
            <div className="text-xl font-bold text-white">
              ₹{p.priceInr.toLocaleString("en-IN")}
            </div>
            <div className="text-xs text-slate-500">{p.durationWeeks} weeks</div>
          </div>
        </div>
        <Link href={`/internships/${p.slug}`} className="btn btn-primary w-full justify-center">
          View Details & Enroll
        </Link>
      </div>
    </div>
  );
}
