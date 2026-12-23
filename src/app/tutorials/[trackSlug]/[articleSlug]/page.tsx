import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import TutorialReader from "./TutorialReader";

type Params = { params: Promise<{ trackSlug: string; articleSlug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { trackSlug, articleSlug } = await params;
  const tutorial = await prisma.tutorial.findUnique({
    where: { trackSlug_articleSlug: { trackSlug, articleSlug } },
  });
  if (!tutorial) return { title: "Not Found" };
  return {
    title: tutorial.title,
    description: tutorial.excerpt,
  };
}

async function getArticleData(trackSlug: string, articleSlug: string) {
  const tutorial = await prisma.tutorial.findUnique({
    where: { trackSlug_articleSlug: { trackSlug, articleSlug } },
    include: { module: true },
  });
  if (!tutorial) return null;

  const modules = await prisma.tutorialModule.findMany({
    where: { trackSlug },
    include: { articles: { orderBy: { order: "asc" } } },
    orderBy: { order: "asc" },
  });

  const allArticles = modules.flatMap((m) =>
    m.articles.map((a) => ({ ...a, moduleTitle: m.title, moduleOrder: m.order }))
  );
  const idx = allArticles.findIndex((a) => a.articleSlug === articleSlug);
  const prev = idx > 0 ? allArticles[idx - 1] : null;
  const next = idx < allArticles.length - 1 ? allArticles[idx + 1] : null;

  return { tutorial, modules, prev, next };
}

export default async function ArticlePage({ params }: Params) {
  const { trackSlug, articleSlug } = await params;
  const data = await getArticleData(trackSlug, articleSlug);
  if (!data) notFound();

  const { tutorial, modules, prev, next } = data;
  const tags = JSON.parse(tutorial.tags) as string[];
  const trackName = trackSlug === "web-development" ? "Web Development" : "AI & ML";

  return (
    <div className="pt-16 min-h-screen bg-[#080E1A]">
      <div className="wrap py-8">
        <div className="grid lg:grid-cols-[260px_1fr] gap-8">

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 card p-4 max-h-[calc(100vh-7rem)] overflow-y-auto">
              <Link
                href={`/tutorials/${trackSlug}`}
                className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 mb-4 transition-colors"
              >
                <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                {trackName}
              </Link>

              <nav aria-label="Tutorial navigation">
                {modules.map((mod) => (
                  <div key={mod.id} className="mb-4">
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2 px-2">
                      {mod.title}
                    </div>
                    {mod.articles.map((a) => {
                      const isActive = a.articleSlug === articleSlug;
                      return (
                        <Link
                          key={a.id}
                          href={`/tutorials/${trackSlug}/${a.articleSlug}`}
                          className={`flex items-start gap-2 px-3 py-2 rounded-lg text-xs mb-0.5 transition-colors ${
                            isActive
                              ? "bg-cyan-500/10 text-cyan-400"
                              : "text-slate-500 hover:text-slate-200 hover:bg-white/[0.04]"
                          }`}
                        >
                          <span className="mt-0.5 shrink-0">
                            {!a.isPreview ? "🔒" : "📄"}
                          </span>
                          <span className="leading-relaxed">{a.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main article */}
          <main>
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6" aria-label="Breadcrumb">
              <Link href="/tutorials" className="hover:text-slate-300 transition-colors">Tutorials</Link>
              <span>›</span>
              <Link href={`/tutorials/${trackSlug}`} className="hover:text-slate-300 transition-colors">{trackName}</Link>
              <span>›</span>
              <span className="text-slate-400">{tutorial.module.title}</span>
            </nav>

            {/* Article header */}
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className={`badge ${tutorial.difficulty === "Beginner" ? "badge-green" : tutorial.difficulty === "Intermediate" ? "badge-amber" : "badge-red"}`}>
                  {tutorial.difficulty}
                </span>
                <span className="text-xs text-slate-500">{tutorial.readMinutes} min read</span>
                {!tutorial.isPreview && (
                  <span className="badge badge-amber text-xs">Enrolled students only</span>
                )}
              </div>
              <h1 className="text-white mb-3">{tutorial.title}</h1>
              <p className="text-slate-400 leading-relaxed">{tutorial.excerpt}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {tags.map((tag) => (
                  <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-white/[0.04] text-slate-500 border border-white/[0.07]">
                    {tag}
                  </span>
                ))}
              </div>
            </header>

            {/* Client-side reader with Mark Complete, syntax highlighting */}
            <TutorialReader
              tutorialId={tutorial.id}
              content={tutorial.content}
              isPreview={tutorial.isPreview}
              prev={prev ? { trackSlug, articleSlug: prev.articleSlug, title: prev.title } : null}
              next={next ? { trackSlug, articleSlug: next.articleSlug, title: next.title } : null}
            />
          </main>
        </div>
      </div>
    </div>
  );
}
