import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { COMPANY, COMPANY_STATS } from "@/lib/companyStats";

export const dynamic = "force-dynamic";

async function getPrograms() {
  try {
    const programs = await prisma.program.findMany({
      where: { isActive: true },
      orderBy: [{ trackSlug: "asc" }, { durationWeeks: "asc" }],
      take: 4,
    });
    return programs.map((p) => ({
      ...p,
      highlights: JSON.parse(p.highlights) as string[],
      techStack: JSON.parse(p.techStack) as string[],
    }));
  } catch {
    return [];
  }
}

const solutions = [
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    title: "AI & Machine Learning",
    desc: "Custom AI chatbots, predictive analytics, computer vision, and workflow automation tailored to your business.",
    chip: "badge-sky",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: "Cloud & Deployment",
    desc: "Zero-downtime CI/CD pipelines, AWS/GCP server management, Docker containerization, and high-speed web hosting.",
    chip: "badge-mint",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    title: "Custom Web Development",
    desc: "Full-stack enterprise web applications, SaaS platforms, and dynamic portals built for performance and security.",
    chip: "badge-pink",
  },
];

const caseStudies = [
  {
    badge: "Web Deployment",
    client: "ShopKart Retail",
    title: "AutoScale E-Commerce Cloud",
    desc: "Migrated a high-traffic retail platform to a load-balanced Kubernetes cluster with 99.99% uptime.",
    metric: "99.99%",
    metricLabel: "Uptime SLA",
    accent: "var(--mint)",
  },
  {
    badge: "AI Solution",
    client: "FinCorp India",
    title: "FinBot AI Assistant",
    desc: "Deployed an NLP-driven customer support assistant reducing ticket resolution time by 65%.",
    metric: "65%",
    metricLabel: "Faster resolution",
    accent: "var(--sky)",
  },
];

const blogPosts = [
  {
    date: "05 Dec 2026",
    author: "Anand Tech Team",
    title: "How AI Agents are Transforming Indian Enterprises in 2026",
    excerpt:
      "Artificial Intelligence has moved beyond simple chat interfaces. Today, autonomous AI agents handle end-to-end operations from supply chain forecasting to automated code deployment...",
    slug: "ai-agents-transforming-enterprises",
    chip: "badge-sky",
    tag: "AI Engineering",
  },
  {
    date: "05 Dec 2026",
    author: "DevOps Lead",
    title: "Best Practices for Zero-Downtime Web Deployment",
    excerpt:
      "Deploying updates without disrupting active users is critical. Using Blue-Green deployment strategies and automated health checks ensures seamless releases...",
    slug: "zero-downtime-deployment",
    chip: "badge-mint",
    tag: "DevOps",
  },
];

export default async function HomePage() {
  const programs = await getPrograms();
  const webPrograms = programs.filter((p) => p.trackSlug === "web-development");
  const aiPrograms = programs.filter((p) => p.trackSlug === "ai-ml");

  return (
    <>
      {/* ── HERO — Company trust + stats showcase ─────────────────── */}
      <section
        className="relative min-h-screen flex flex-col justify-center overflow-hidden"
        style={{ background: "var(--surface-base)" }}
        aria-label="Hero"
      >
        {/* Blob decorations */}
        <Blob color="var(--yellow)" className="absolute w-80 h-80 opacity-60"
          style={{ top: "8%", left: "52%", transform: "rotate(-15deg)" }} />
        <Blob color="var(--pink)" className="absolute w-52 h-52 opacity-40"
          style={{ bottom: "22%", left: "42%", transform: "rotate(25deg)" }} />

        {/* Copy */}
        <div className="wrap relative z-10 pt-28 pb-8">
          <div className="max-w-3xl">
            {/* Identity badge — most important trust signal */}
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border"
              style={{ background: "var(--surface-raised)", borderColor: "var(--border)", boxShadow: "var(--shadow-sm)" }}>
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "var(--mint-mid)" }} />
              <span className="text-xs font-bold" style={{ color: "var(--ink-mid)" }}>
                Est. {COMPANY.incorporationYear} · CIN: {COMPANY.cin} · {COMPANY.location}
              </span>
            </div>

            <h1 className="mb-6 leading-tight" style={{ color: "var(--ink)" }}>
              Train with India&apos;s{" "}
              <span style={{
                background: "var(--yellow)",
                borderRadius: "10px",
                padding: "2px 12px",
                display: "inline",
                whiteSpace: "nowrap",
              }}>
                14-year
              </span>{" "}
              engineering studio
            </h1>

            <p className="text-lg max-w-2xl mb-8 leading-relaxed" style={{ color: "var(--ink-mid)" }}>
              {COMPANY.shortName} has built production AI and cloud systems since{" "}
              <strong style={{ color: "var(--ink)" }}>August 2012</strong>. Our internships
              use the same stacks and standards — not toy projects. Web Development and
              AI & Machine Learning tracks. Transparent INR pricing. Certificates your
              recruiter can verify at a URL.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/internships" className="btn btn-primary btn-lg">
                View Internship Tracks
                <span className="arrow-pill" aria-hidden="true">
                  <svg width="11" height="11" fill="none" stroke="#111" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </Link>
              <Link href="/about" className="btn btn-secondary btn-lg">
                Our 14-year story
              </Link>
            </div>
          </div>
        </div>

        {/* Stats strip — full-width at bottom of hero */}
        <div className="wrap relative z-10 pb-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {COMPANY_STATS.map((s) => (
              <StatCard key={s.label} stat={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT YOU BUILD — Track cards + terminal ───────────────── */}
      <section className="section-pad relative overflow-hidden" style={{ background: "var(--surface-section)" }}>
        <Blob color="var(--mint)" className="absolute w-64 h-64 opacity-35"
          style={{ top: "-5%", right: "-5%" }} />
        <div className="wrap relative z-10">
          <div className="text-center mb-14">
            <div className="badge badge-dark mb-4">Two Flagship Tracks</div>
            <h2 className="mb-4">Choose your engineering path</h2>
            <p className="max-w-xl mx-auto">
              Real curricula, real projects, real mentors. Both tracks end with
              a verifiable certificate and a portfolio that proves you can ship.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Web Dev */}
            <div className="card card-elevated overflow-hidden group">
              <div className="relative h-48">
                <Image src="/assets/img/track-web-dev.webp" alt="Web Development track" fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(247,244,240,0.95) 0%, rgba(247,244,240,0.4) 60%, transparent 100%)" }} />
                <div className="absolute bottom-4 left-5">
                  <span className="badge badge-mint">Web Development</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="mb-2">Frontend, Full-Stack & Cloud</h3>
                <p className="text-sm mb-5">
                  HTML/CSS → React → Next.js → PostgreSQL → Docker → Cloud deployment.
                  Build 5–12 real projects across 4–12 weeks.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {webPrograms[0]?.techStack.slice(0, 5).map((tech) => (
                    <span key={tech} className="text-xs px-2.5 py-1 rounded-full font-semibold"
                      style={{ background: "var(--surface-section)", color: "var(--ink-mid)", border: "1.5px solid var(--border)" }}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs mb-1" style={{ color: "var(--ink-muted)" }}>Starting from</div>
                    <div className="text-xl font-black" style={{ color: "var(--ink)" }}>
                      ₹{webPrograms[0]?.priceInr.toLocaleString("en-IN") ?? "—"}
                      <span className="text-sm font-semibold ml-1" style={{ color: "var(--ink-muted)" }}>/ 4 weeks</span>
                    </div>
                  </div>
                  <Link href="/internships/web-dev-foundation" className="btn btn-primary btn-sm">
                    Explore
                    <span className="arrow-pill" style={{ width: "20px", height: "20px" }} aria-hidden="true">
                      <svg width="9" height="9" fill="none" stroke="#111" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* AI/ML */}
            <div className="card card-elevated overflow-hidden group">
              <div className="relative h-48">
                <Image src="/assets/img/track-ai-ml.webp" alt="AI & ML track" fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(247,244,240,0.95) 0%, rgba(247,244,240,0.4) 60%, transparent 100%)" }} />
                <div className="absolute bottom-4 left-5">
                  <span className="badge badge-sky">AI & Machine Learning</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="mb-2">Classical ML → Deep Learning → LLMs</h3>
                <p className="text-sm mb-5">
                  Python → Pandas → Scikit-learn → PyTorch → HuggingFace → LangChain → production AI APIs.
                  Real datasets, real products.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {aiPrograms[0]?.techStack.slice(0, 5).map((tech) => (
                    <span key={tech} className="text-xs px-2.5 py-1 rounded-full font-semibold"
                      style={{ background: "var(--surface-section)", color: "var(--ink-mid)", border: "1.5px solid var(--border)" }}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs mb-1" style={{ color: "var(--ink-muted)" }}>Starting from</div>
                    <div className="text-xl font-black" style={{ color: "var(--ink)" }}>
                      ₹{aiPrograms[0]?.priceInr.toLocaleString("en-IN") ?? "—"}
                      <span className="text-sm font-semibold ml-1" style={{ color: "var(--ink-muted)" }}>/ 4 weeks</span>
                    </div>
                  </div>
                  <Link href="/internships/aiml-foundation" className="btn btn-primary btn-sm">
                    Explore
                    <span className="arrow-pill" style={{ width: "20px", height: "20px" }} aria-hidden="true">
                      <svg width="9" height="9" fill="none" stroke="#111" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Terminal preview */}
          <div className="max-w-2xl mx-auto">
            <p className="text-center text-sm font-semibold mb-4" style={{ color: "var(--ink-muted)" }}>
              A sample project your peers submit during the Web Dev internship:
            </p>
            <HeroTerminal />
          </div>

          <div className="text-center mt-10">
            <Link href="/internships" className="btn btn-secondary">
              Compare All Tiers & Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* ── ENTERPRISE SOLUTIONS ──────────────────────────────────── */}
      <section className="section-pad relative overflow-hidden" style={{ background: "var(--surface-base)" }}>
        <Blob color="var(--pink)" className="absolute w-56 h-56 opacity-30"
          style={{ bottom: "10%", right: "5%" }} />
        <div className="wrap relative z-10">
          <div className="max-w-2xl mb-14">
            <div className="badge badge-yellow mb-4">Enterprise Engineering</div>
            <h2 className="mb-4">The same systems we build for clients</h2>
            <p className="leading-relaxed">
              Since {COMPANY.incorporationYear}, {COMPANY.shortName} has delivered enterprise-grade AI
              and cloud engineering to businesses across India. When you join our internships,
              you work on the same real-world stack our engineers use.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {solutions.map((s) => (
              <div key={s.title} className="card p-6">
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: "var(--surface-section)" }}>
                  {s.icon}
                </div>
                <div className="mb-2">
                  <span className={`badge ${s.chip} mb-3`}>{s.title}</span>
                </div>
                <p className="text-sm leading-relaxed">{s.desc}</p>
                <Link href="/contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold transition-colors"
                  style={{ color: "var(--ink)" }}>
                  Enquire now
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CASE STUDIES ─────────────────────────────────────────── */}
      <section className="section-pad" style={{ background: "var(--surface-section)" }}>
        <div className="wrap">
          <div className="text-center mb-12">
            <div className="badge badge-pink mb-4">Client Work</div>
            <h2>Production deployments since 2012</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((cs) => (
              <div key={cs.title} className="card p-8"
                style={{ borderTopWidth: "4px", borderTopColor: cs.accent }}>
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="badge mb-3"
                      style={{ background: cs.accent, color: "var(--ink)", border: "none" }}>
                      {cs.badge}
                    </span>
                    <div className="text-xs font-semibold mt-1" style={{ color: "var(--ink-muted)" }}>{cs.client}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-black" style={{ color: "var(--ink)" }}>{cs.metric}</div>
                    <div className="text-xs font-semibold" style={{ color: "var(--ink-muted)" }}>{cs.metricLabel}</div>
                  </div>
                </div>
                <h3 className="mb-3">{cs.title}</h3>
                <p className="text-sm leading-relaxed">{cs.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MENTORSHIP CTA ────────────────────────────────────────── */}
      <section className="section-pad relative overflow-hidden" style={{ background: "var(--yellow)" }}>
        <Blob color="rgba(255,255,255,0.4)" className="absolute w-72 h-72"
          style={{ top: "-20%", right: "10%" }} />
        <Blob color="rgba(255,255,255,0.25)" className="absolute w-48 h-48"
          style={{ bottom: "-15%", left: "5%" }} />
        <div className="wrap relative z-10">
          <div className="max-w-2xl">
            <div className="badge badge-dark mb-6">Mentorship-first</div>
            <h2 className="mb-6" style={{ color: "var(--ink)" }}>
              Real engineers review every line of code you write
            </h2>
            <p className="text-lg leading-relaxed mb-10" style={{ color: "var(--ink-mid)" }}>
              Your internship isn&apos;t a video course. Each project is reviewed by
              working engineers with production experience. You get rubric-graded
              feedback, revision rounds, and an approval before certification.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/internships" className="btn btn-primary btn-lg">
                Start your internship
                <span className="arrow-pill" aria-hidden="true">
                  <svg width="11" height="11" fill="none" stroke="#111" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </Link>
              <a href={`tel:${COMPANY.phone.replace(/\D/g, "")}`} className="btn btn-secondary btn-lg">
                Call {COMPANY.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── BLOG ──────────────────────────────────────────────────── */}
      <section className="section-pad" style={{ background: "var(--surface-base)" }}>
        <div className="wrap">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="badge badge-sky mb-4">Insights</div>
              <h2>Latest from the engineering desk</h2>
            </div>
            <Link href="/blog" className="hidden md:flex btn btn-secondary btn-sm">All posts →</Link>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <article key={post.slug} className="card p-7 group">
                <div className="flex items-center gap-3 mb-5">
                  <span className={`badge ${post.chip} text-xs`}>{post.tag}</span>
                  <span className="text-xs font-semibold" style={{ color: "var(--ink-muted)" }}>{post.date}</span>
                  <span style={{ color: "var(--ink-muted)" }}>·</span>
                  <span className="text-xs" style={{ color: "var(--ink-muted)" }}>{post.author}</span>
                </div>
                <h3 className="font-black mb-3 leading-snug transition-colors group-hover:opacity-70">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold transition-colors"
                  style={{ color: "var(--ink)" }}>
                  Read more
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </article>
            ))}
          </div>
          <div className="text-center mt-8 md:hidden">
            <Link href="/blog" className="btn btn-secondary">All posts</Link>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────────────── */}
      <section className="section-pad relative overflow-hidden" style={{ background: "var(--surface-section)" }}>
        <Blob color="var(--yellow)" className="absolute w-80 h-80 opacity-60"
          style={{ bottom: "-20%", right: "-10%" }} />
        <div className="wrap relative z-10 text-center">
          <h2 className="mb-4">
            Ready to train with India&apos;s{" "}
            <span style={{ background: "var(--ink)", color: "#fff", borderRadius: "8px", padding: "2px 10px" }}>
              most experienced
            </span>{" "}
            engineering studio?
          </h2>
          <p className="text-lg max-w-xl mx-auto mb-10">
            {COMPANY.yearsInBusiness} years of production software. 6 internship programs. 100% verifiable certificates.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/register" className="btn btn-primary btn-lg">
              Create account
              <span className="arrow-pill" aria-hidden="true">
                <svg width="11" height="11" fill="none" stroke="#111" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </Link>
            <Link href="/contact" className="btn btn-secondary btn-lg">Talk to our team</Link>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── Stat card — Miyama-style with colored top accent ─────── */
function StatCard({ stat }: { stat: typeof import("@/lib/companyStats").COMPANY_STATS[number] }) {
  return (
    <div className="card p-5 flex flex-col" style={{ borderTopWidth: "3px", borderTopColor: stat.accent }}>
      <div className="text-3xl font-black mb-1" style={{ color: "var(--ink)" }}>{stat.value}</div>
      <div className="text-sm font-bold mb-0.5" style={{ color: "var(--ink)" }}>{stat.label}</div>
      <div className="text-xs font-semibold mt-auto pt-2" style={{ color: "var(--ink-muted)" }}>{stat.sub}</div>
    </div>
  );
}

/* ── Blob — organic pastel shape ─────────────────────────── */
function Blob({ color, className, style }: { color: string; className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 200 200" className={className}
      style={{ ...style, fill: color, pointerEvents: "none" }} aria-hidden="true">
      <path transform="translate(100 100)"
        d="M42.7,-61.4C55.5,-54.4,66.3,-42.4,70.9,-28.3C75.5,-14.2,73.9,2.1,68.4,16.7C63,31.3,53.7,44.1,42.1,53.4C30.6,62.7,16.7,68.5,0.4,68.1C-16,67.7,-32,61.1,-44.6,51.5C-57.2,41.9,-66.4,29.4,-70.4,15C-74.4,0.6,-73.1,-15.7,-65.9,-28.9C-58.7,-42.1,-45.5,-52.1,-31.7,-58.8C-17.9,-65.5,-3.4,-68.9,8.9,-67.4C21.2,-65.9,29.9,-68.5,42.7,-61.4Z" />
    </svg>
  );
}

/* ── Hero terminal code preview ──────────────────────────── */
function HeroTerminal() {
  const code = `import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json(
      { error: "Unauthorized" }, { status: 401 }
    );
  }

  const { title, repoUrl } = await req.json();

  const project = await prisma.project.create({
    data: { title, repoUrl, userId: session.userId,
            status: "SUBMITTED" },
  });

  return NextResponse.json(project, { status: 201 });
}`;

  return (
    <div className="terminal">
      <div className="terminal-header">
        <div className="terminal-dots">
          <span style={{ background: "#FF5F57" }} />
          <span style={{ background: "#FEBC2E" }} />
          <span style={{ background: "#28C840" }} />
        </div>
        <span className="terminal-tab">app/api/projects/route.ts</span>
      </div>
      <pre style={{ margin: 0, border: "none", borderRadius: 0, padding: "1.25rem 1.5rem", fontSize: "0.8125rem", lineHeight: "1.65" }}>
        <code style={{ color: "#c8d6e5" }}>{code}</code>
      </pre>
    </div>
  );
}

