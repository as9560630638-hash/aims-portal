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
      <section className="pt-28 pb-16 relative overflow-hidden" style={{ background: "var(--surface-base)" }}>
        <div className="absolute inset-0 bg-grid" />
        <div className="wrap relative">
          <div className="badge badge-sky mb-5">Tutorial Hub</div>
          <h1 className="max-w-3xl mb-5">
            Technical articles written to{" "}
            <span style={{ background: "var(--yellow)", borderRadius: "8px", padding: "0 8px" }}>actually teach you</span>
          </h1>
          <p className="text-lg max-w-2xl mb-8">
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
      <section className="section-pad" style={{ background: "var(--surface-section)" }} id="web-development">
        <div className="wrap">
          <div className="flex items-center gap-3 mb-10">
            <span className="badge badge-mint">Web Development</span>
            <h2>{webTutorials.length} articles</h2>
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
      <section className="section-pad" style={{ background: "var(--surface-base)" }} id="ai-ml">
        <div className="wrap">
          <div className="flex items-center gap-3 mb-10">
            <span className="badge badge-sky">AI & Machine Learning</span>
            <h2>{aiTutorials.length} articles</h2>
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
      <section className="section-pad relative" style={{ background: "var(--yellow)" }}>
        <div className="wrap relative text-center">
          <h2 className="mb-4">Want full access to all tutorials?</h2>
          <p className="max-w-lg mx-auto mb-8">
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
            <span className="text-xs font-semibold" style={{ color: "var(--ink-muted)" }}>{t.module.title}</span>
            <div className="flex items-center gap-2">
              {!t.isPreview && (
                <span className="badge badge-yellow text-xs" style={{ padding: "2px 8px" }}>
                  <svg width="10" height="10" fill="currentColor" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
                  Enrolled
                </span>
              )}
              {t.isPreview && (
                <span className="badge badge-mint text-xs" style={{ padding: "2px 8px" }}>Free</span>
              )}
            </div>
          </div>
          <h3 className="font-bold mb-2 group-hover:opacity-70 transition-opacity leading-snug">
            {t.title}
          </h3>
          <p className="text-sm leading-relaxed mb-4 flex-1 line-clamp-2">{t.excerpt}</p>
          <div className="flex items-center gap-2 mt-auto">
            <span className={`badge text-xs ${difficultyColor[t.difficulty] ?? "badge-sky"}`} style={{ padding: "2px 8px" }}>
              {t.difficulty}
            </span>
            <span className="text-xs" style={{ color: "var(--ink-muted)" }}>{t.readMinutes} min read</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
