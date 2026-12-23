import { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tutorials — Web Dev & AI/ML Written Guides",
  description:
    "GeeksforGeeks-style written tutorials for Web Development and AI & Machine Learning. Free preview articles, full access for enrolled students.",
};

async function getTutorials() {
  try {
    const tutorials = await prisma.tutorial.findMany({
      include: { module: { select: { title: true, slug: true, order: true } } },
      orderBy: [{ module: { order: "asc" } }, { order: "asc" }],
    });
    return tutorials.map((t) => ({ ...t, tags: JSON.parse(t.tags) as string[] }));
  } catch {
    return [];
  }
}

const difficultyColor: Record<string, string> = {
  Beginner: "badge-green",
  Intermediate: "badge-amber",
  Advanced: "badge-red",
};

export default async function TutorialsPage() {
  const tutorials = await getTutorials();
  const webTutorials = tutorials.filter((t) => t.trackSlug === "web-development");
  const aiTutorials = tutorials.filter((t) => t.trackSlug === "ai-ml");

  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="wrap relative">
          <div className="badge badge-indigo mb-5">Tutorial Hub</div>
          <h1 className="text-white max-w-3xl mb-5">
            Technical articles written to{" "}
            <span className="text-gradient">actually teach you</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mb-8">
            Structured written guides for Web Development and AI & ML.
            Preview articles are free. Full track access is included with any internship enrollment.
          </p>
          <div className="flex gap-3">
            <Link href="#web-development" className="btn btn-primary">Web Dev tutorials</Link>
            <Link href="#ai-ml" className="btn btn-secondary">AI/ML tutorials</Link>
          </div>
        </div>
      </section>

      {/* Web Dev */}
      <section className="section-pad bg-[#080E1A]" id="web-development">
        <div className="wrap">
          <div className="flex items-center gap-3 mb-10">
            <span className="badge badge-cyan">Web Development</span>
            <h2 className="text-white">{webTutorials.length} articles</h2>
          </div>
          <TutorialGrid tutorials={webTutorials} />
          <div className="mt-8 text-center">
            <Link href="/tutorials/web-development" className="btn btn-secondary">
              Browse all Web Dev articles →
            </Link>
          </div>
        </div>
      </section>

      {/* AI/ML */}
      <section className="section-pad" id="ai-ml">
        <div className="wrap">
          <div className="flex items-center gap-3 mb-10">
            <span className="badge badge-indigo">AI & Machine Learning</span>
            <h2 className="text-white">{aiTutorials.length} articles</h2>
          </div>
          <TutorialGrid tutorials={aiTutorials} />
          <div className="mt-8 text-center">
            <Link href="/tutorials/ai-ml" className="btn btn-secondary">
              Browse all AI/ML articles →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad bg-mesh relative">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="wrap relative text-center">
          <h2 className="text-white mb-4">Want full access to all tutorials?</h2>
          <p className="text-slate-400 max-w-lg mx-auto mb-8">
            Enroll in any internship track to unlock all articles, track your progress,
            and earn a verifiable certificate.
          </p>
          <Link href="/internships" className="btn btn-primary btn-lg">
            View internship tracks
          </Link>
        </div>
      </section>
    </>
  );
}

type TutorialItem = {
  id: string;
  trackSlug: string;
  articleSlug: string;
  title: string;
  excerpt: string;
  difficulty: string;
  readMinutes: number;
  isPreview: boolean;
  tags: string[];
  module: { title: string; slug: string };
};

function TutorialGrid({ tutorials }: { tutorials: TutorialItem[] }) {
  return (
    <div className="grid md:grid-cols-2 gap-5">
      {tutorials.map((t) => (
        <Link
          key={t.id}
          href={`/tutorials/${t.trackSlug}/${t.articleSlug}`}
          className="card p-5 group flex flex-col"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-500 font-medium">{t.module.title}</span>
            <div className="flex items-center gap-2">
              {!t.isPreview && (
                <span className="badge badge-amber text-xs py-0.5 px-2">
                  <svg width="10" height="10" fill="currentColor" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
                  Enrolled
                </span>
              )}
              {t.isPreview && (
                <span className="badge badge-green text-xs py-0.5 px-2">Free</span>
              )}
            </div>
          </div>
          <h3 className="text-white font-semibold mb-2 group-hover:text-cyan-400 transition-colors leading-snug">
            {t.title}
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1 line-clamp-2">{t.excerpt}</p>
          <div className="flex items-center gap-2 mt-auto">
            <span className={`badge text-xs py-0.5 px-2 ${difficultyColor[t.difficulty] ?? "badge-cyan"}`}>
              {t.difficulty}
            </span>
            <span className="text-xs text-slate-600">{t.readMinutes} min read</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
