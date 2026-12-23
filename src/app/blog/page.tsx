import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog — Insights on AI, DevOps & Web Engineering",
  description:
    "Latest updates on AI agents, DevOps, web deployment, and software engineering from the AIMS engineering team.",
};

const posts = [
  {
    slug: "ai-agents-transforming-enterprises",
    tag: "AI Engineering",
    date: "05 Dec 2026",
    author: "Anand Tech Team",
    title: "How AI Agents are Transforming Indian Enterprises in 2026",
    excerpt:
      "Artificial Intelligence has moved beyond simple chat interfaces. Today, autonomous AI agents handle end-to-end operations from supply chain forecasting to automated code deployment. We examine how Indian enterprises are deploying agentic workflows in production.",
    readMin: 7,
    color: "indigo",
  },
  {
    slug: "zero-downtime-deployment",
    tag: "DevOps",
    date: "05 Dec 2026",
    author: "DevOps Lead",
    title: "Best Practices for Zero-Downtime Web Deployment",
    excerpt:
      "Deploying updates without disrupting active users is critical. Using Blue-Green deployment strategies and automated health checks ensures seamless releases. We cover the exact setup we use for our clients' production systems.",
    readMin: 9,
    color: "cyan",
  },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="wrap relative">
          <div className="badge badge-indigo mb-5">Insights & Tech Blog</div>
          <h1 className="text-white max-w-3xl mb-5">
            Latest updates on AI, DevOps &{" "}
            <span className="text-gradient">web engineering</span>
          </h1>
        </div>
      </section>

      <section className="section-pad bg-[#080E1A]">
        <div className="wrap">
          <div className="max-w-3xl mx-auto space-y-8">
            {posts.map((post) => (
              <article key={post.slug} className="card p-8 group">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className={`badge ${post.color === "cyan" ? "badge-cyan" : "badge-indigo"}`}>
                    {post.tag}
                  </span>
                  <span className="text-xs text-slate-600">{post.date}</span>
                  <span className="text-xs text-slate-600">·</span>
                  <span className="text-xs text-slate-600">{post.author}</span>
                  <span className="text-xs text-slate-600">·</span>
                  <span className="text-xs text-slate-600">{post.readMin} min read</span>
                </div>
                <h2 className="text-white text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  Read article
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
