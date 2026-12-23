import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ trackSlug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { trackSlug } = await params;
  const name = trackSlug === "web-development" ? "Web Development" : "AI & Machine Learning";
  return {
    title: `${name} Tutorials — AIMS Portal`,
    description: `Written tutorial hub for ${name}. Free preview articles + full access for enrolled students.`,
  };
}

async function getModulesWithTutorials(trackSlug: string) {
  try {
    return await prisma.tutorialModule.findMany({
      where: { trackSlug },
      include: {
        articles: { orderBy: { order: "asc" } },
      },
      orderBy: { order: "asc" },
    });
  } catch {
    return [];
  }
}

const difficultyColor: Record<string, string> = {
  Beginner: "badge-mint",
  Intermediate: "badge-yellow",
  Advanced: "badge-pink",
};

export default async function TrackTutorialsPage({ params }: Params) {
  const { trackSlug } = await params;
  if (!["web-development", "ai-ml"].includes(trackSlug)) notFound();

  const modules = await getModulesWithTutorials(trackSlug);
  const trackName = trackSlug === "web-development" ? "Web Development" : "AI & Machine Learning";
  const badgeClass = trackSlug === "web-development" ? "badge-mint" : "badge-sky";
  const isWebDev = trackSlug === "web-development";

  const totalArticles = modules.reduce((sum, m) => sum + m.articles.length, 0);

  return (
    <>
      {/* Header */}
      <section className="pt-28 pb-12 relative overflow-hidden" style={{ background: "var(--surface-base)" }}>
        <div className="absolute inset-0 bg-grid" style={{ opacity: 0.4 }} />
        <div className="wrap relative">
          <Link
            href="/tutorials"
            className="inline-flex items-center gap-1.5 text-sm mb-6 transition-opacity hover:opacity-70"
            style={{ color: "var(--ink-muted)" }}
          >
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            All tutorials
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`badge ${badgeClass}`}>{trackName}</span>
            <span className="text-sm font-semibold" style={{ color: "var(--ink-muted)" }}>{totalArticles} articles</span>
          </div>
          <h1 className="max-w-2xl mb-4" style={{ color: "var(--ink)" }}>{trackName} Tutorial Hub</h1>
          <p className="max-w-xl" style={{ color: "var(--ink-mid)" }}>
            Free preview articles are open to everyone. Full article access requires
            enrollment in a {trackName} internship track.
          </p>
        </div>
      </section>

      {/* HTTP flow diagram — web-development track only */}
      {isWebDev && (
        <section className="py-8" style={{ background: "var(--surface-section)" }}>
          <div className="wrap">
            <div className="card p-5">
              <div className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "var(--ink-muted)" }}>
                How HTTP Works — the foundation of every web app
              </div>
              <div className="relative w-full overflow-hidden rounded-xl" style={{ maxHeight: "320px" }}>
                <Image
                  src="/assets/img/tutorial-http-flow.webp"
                  alt="Diagram showing the HTTP request-response cycle from browser to server"
                  width={1200}
                  height={600}
                  className="w-full object-contain"
                  priority
                />
              </div>
              <p className="text-xs mt-3" style={{ color: "var(--ink-muted)" }}>
                Every web request you make follows this flow. Understanding it is the first step in every AIMS Web Dev module.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Module sidebar + article list layout */}
      <div className="min-h-screen" style={{ background: "var(--surface-base)" }}>
        <div className="wrap py-10">
          {modules.length === 0 ? (
            <div className="card p-10 text-center">
              <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
                Curriculum is being prepared — check back soon.
              </p>
            </div>
          ) : (
            <div className="grid lg:grid-cols-4 gap-8">
              {/* Sidebar */}
              <aside className="lg:col-span-1">
                <div className="sticky top-24 card p-4">
                  <div className="text-xs font-bold uppercase tracking-widest mb-3 px-2" style={{ color: "var(--ink-muted)" }}>
                    Modules
                  </div>
                  <nav aria-label="Tutorial modules">
                    {modules.map((mod) => (
                      <div key={mod.id} className="mb-1">
                        <a
                          href={`#module-${mod.slug}`}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors"
                          style={{ color: "var(--ink-mid)" }}
                        >
                          <span className="w-5 h-5 rounded flex items-center justify-center text-xs font-bold flex-shrink-0"
                            style={{ background: "var(--surface-section)", color: "var(--ink-muted)" }}>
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
                    <h2 className="text-lg font-bold mb-5 flex items-center gap-3" style={{ color: "var(--ink)" }}>
                      <span className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black"
                        style={{ background: "var(--yellow)", color: "var(--ink)" }}>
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
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                              style={{ background: "var(--surface-section)", border: "1.5px solid var(--border)" }}>
                              {article.isPreview ? (
                                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
                                  style={{ color: "var(--mint-mid, #3DD9A0)" }}>
                                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                                  <polyline points="14 2 14 8 20 8"/>
                                </svg>
                              ) : (
                                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
                                  style={{ color: "var(--sky-mid, #5BAEE8)" }}>
                                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
                                </svg>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <h3 className="font-bold text-sm transition-opacity group-hover:opacity-70" style={{ color: "var(--ink)" }}>
                                  {article.title}
                                </h3>
                                {!article.isPreview && (
                                  <span className="badge badge-yellow text-xs" style={{ padding: "2px 8px" }}>Enrolled only</span>
                                )}
                                {article.isPreview && (
                                  <span className="badge badge-mint text-xs" style={{ padding: "2px 8px" }}>Free</span>
                                )}
                              </div>
                              <p className="text-xs leading-relaxed line-clamp-1 mb-2" style={{ color: "var(--ink-muted)" }}>
                                {article.excerpt}
                              </p>
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className={`badge text-xs ${difficultyColor[article.difficulty] ?? "badge-sky"}`}
                                  style={{ padding: "2px 8px" }}>
                                  {article.difficulty}
                                </span>
                                <span className="text-xs" style={{ color: "var(--ink-muted)" }}>{article.readMinutes} min</span>
                                {tags.slice(0, 2).map((tag: string) => (
                                  <span key={tag} className="text-xs px-1.5 py-0.5 rounded"
                                    style={{ background: "var(--surface-section)", color: "var(--ink-muted)" }}>
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"
                              viewBox="0 0 24 24" className="flex-shrink-0 mt-1 transition-opacity group-hover:opacity-70"
                              style={{ color: "var(--ink-muted)" }}>
                              <path d="M5 12h14M12 5l7 7-7 7"/>
                            </svg>
                          </Link>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </main>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
