import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

type Params = { params: Promise<{ trackSlug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { trackSlug } = await params;
  const name = trackSlug === "web-development" ? "Web Development" : "AI & Machine Learning";
  return {
    title: `${name} Tutorials`,
    description: `Written tutorial hub for ${name}. Free preview articles + full access for enrolled students.`,
  };
}

async function getModulesWithTutorials(trackSlug: string) {
  return prisma.tutorialModule.findMany({
    where: { trackSlug },
    include: {
      articles: {
        orderBy: { order: "asc" },
      },
    },
    orderBy: { order: "asc" },
  });
}

const difficultyColor: Record<string, string> = {
  Beginner: "badge-green",
  Intermediate: "badge-amber",
  Advanced: "badge-red",
};

export default async function TrackTutorialsPage({ params }: Params) {
  const { trackSlug } = await params;
  if (!["web-development", "ai-ml"].includes(trackSlug)) notFound();

  const modules = await getModulesWithTutorials(trackSlug);
  const trackName = trackSlug === "web-development" ? "Web Development" : "AI & Machine Learning";
  const badgeClass = trackSlug === "web-development" ? "badge-cyan" : "badge-indigo";

  const totalArticles = modules.reduce((sum, m) => sum + m.articles.length, 0);

  return (
    <>
      {/* Header */}
      <section className="pt-28 pb-12 bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="wrap relative">
          <Link href="/tutorials" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 mb-6 transition-colors">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            All tutorials
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`badge ${badgeClass}`}>{trackName}</span>
            <span className="text-sm text-slate-500">{totalArticles} articles</span>
          </div>
          <h1 className="text-white max-w-2xl mb-4">{trackName} Tutorial Hub</h1>
          <p className="text-slate-400 max-w-xl">
            Free preview articles are open to everyone. Full article access requires
            enrollment in a {trackName} internship track.
          </p>
        </div>
      </section>

      {/* Module sidebar + article list layout */}
      <div className="bg-[#080E1A] min-h-screen">
        <div className="wrap py-10">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24 card p-4">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3 px-2">
                  Modules
                </div>
                <nav aria-label="Tutorial modules">
                  {modules.map((mod) => (
                    <div key={mod.id} className="mb-1">
                      <a
                        href={`#module-${mod.slug}`}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-white/[0.05] transition-colors"
                      >
                        <span className="w-5 h-5 rounded bg-white/[0.05] flex items-center justify-center text-xs text-slate-600 shrink-0">
                          {mod.order}
                        </span>
                        {mod.title}
                      </a>
                    </div>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Articles */}
            <main className="lg:col-span-3 space-y-10">
              {modules.map((mod) => (
                <section key={mod.id} id={`module-${mod.slug}`}>
                  <h2 className="text-white text-lg font-semibold mb-5 flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-cyan-500/10 text-cyan-400 text-xs font-bold flex items-center justify-center">
                      {mod.order}
                    </span>
                    {mod.title}
                  </h2>
                  <div className="space-y-3">
                    {mod.articles.map((article) => {
                      const tags = JSON.parse(article.tags) as string[];
                      return (
                        <Link
                          key={article.id}
                          href={`/tutorials/${trackSlug}/${article.articleSlug}`}
                          className="card p-4 flex items-start gap-4 group"
                        >
                          <div className="w-10 h-10 rounded-lg bg-white/[0.03] border border-white/[0.07] flex items-center justify-center shrink-0">
                            {article.isPreview ? (
                              <svg width="16" height="16" fill="none" stroke="#06B6D4" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                            ) : (
                              <svg width="16" height="16" fill="none" stroke="#6366F1" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <h3 className="text-white font-medium group-hover:text-cyan-400 transition-colors text-sm">
                                {article.title}
                              </h3>
                              {!article.isPreview && (
                                <span className="badge badge-amber text-xs py-0.5 px-1.5">Enrolled only</span>
                              )}
                            </div>
                            <p className="text-slate-500 text-xs leading-relaxed line-clamp-1 mb-2">{article.excerpt}</p>
                            <div className="flex items-center gap-2">
                              <span className={`badge text-xs py-0.5 px-1.5 ${difficultyColor[article.difficulty] ?? "badge-cyan"}`}>
                                {article.difficulty}
                              </span>
                              <span className="text-xs text-slate-600">{article.readMinutes} min</span>
                              {tags.slice(0, 2).map((tag: string) => (
                                <span key={tag} className="text-xs text-slate-600 bg-white/[0.03] px-1.5 py-0.5 rounded">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="text-slate-600 group-hover:text-cyan-400 shrink-0 mt-1 transition-colors"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                        </Link>
                      );
                    })}
                  </div>
                </section>
              ))}
            </main>
          </div>
        </div>
      </div>
    </>
  );
}
