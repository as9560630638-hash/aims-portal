import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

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

const stats = [
  { value: "2", label: "Internship tracks" },
  { value: "3", label: "Tiers per track" },
  { value: "INR", label: "Transparent pricing" },
  { value: "100%", label: "Verifiable certificates" },
];

const solutions = [
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    title: "AI & Machine Learning Solutions",
    desc: "Custom AI chatbots, predictive analytics, computer vision, and workflow automation tailored to your business.",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: "Cloud & Web Deployment",
    desc: "Zero-downtime CI/CD pipelines, AWS/GCP server management, Docker containerization, and high-speed web hosting.",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    title: "Custom Web Development",
    desc: "Full-stack enterprise web applications, SaaS platforms, and dynamic portals built for performance and security.",
  },
];

const caseStudies = [
  {
    badge: "Web Deployment",
    badgeClass: "badge-cyan",
    client: "ShopKart Retail",
    title: "AutoScale E-Commerce Cloud",
    desc: "Migrated a high-traffic retail platform to a load-balanced Kubernetes cluster with 99.99% uptime.",
    metric: "99.99%",
    metricLabel: "Uptime SLA",
  },
  {
    badge: "AI Solution",
    badgeClass: "badge-indigo",
    client: "FinCorp India",
    title: "FinBot AI Assistant",
    desc: "Deployed an NLP-driven customer support assistant reducing ticket resolution time by 65%.",
    metric: "65%",
    metricLabel: "Faster resolution",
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
    tag: "AI Engineering",
  },
  {
    date: "05 Dec 2026",
    author: "DevOps Lead",
    title: "Best Practices for Zero-Downtime Web Deployment",
    excerpt:
      "Deploying updates without disrupting active users is critical. Using Blue-Green deployment strategies and automated health checks ensures seamless releases...",
    slug: "zero-downtime-deployment",
    tag: "DevOps",
  },
];

export default async function HomePage() {
  const programs = await getPrograms();
  const webPrograms = programs.filter((p) => p.trackSlug === "web-development");
  const aiPrograms = programs.filter((p) => p.trackSlug === "ai-ml");

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden" aria-label="Hero">
        <div className="absolute inset-0 bg-grid opacity-60" />

        <div className="wrap relative z-10 pt-28 pb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left — copy */}
            <div>
              <div className="badge badge-cyan mb-6 inline-flex">
                Engineering Studio + Internship Academy
              </div>

              <h1 className="mb-6">
                Build real systems.{" "}
                <span className="text-cyan-400">Ship production code.</span>{" "}
                Earn verified credentials.
              </h1>

              <p className="text-lg max-w-xl mb-10 leading-relaxed">
                Anand Info Media Solutions runs hands-on internships where you build Web
                Applications and AI products alongside production engineers — not toy
                tutorials. Transparent INR pricing. Verifiable certificates.
              </p>

              <div className="flex flex-wrap gap-4 mb-14">
                <Link href="/internships" className="btn btn-primary btn-lg">
                  View Internship Tracks
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link href="/tutorials" className="btn btn-secondary btn-lg">
                  Explore Tutorials
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-bold mb-0.5" style={{ color: "var(--text-primary)" }}>{s.value}</div>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — terminal */}
            <div className="hidden lg:block">
              <HeroTerminal />
            </div>
          </div>
        </div>
      </section>

      {/* ── INTERNSHIP TRACKS ─────────────────────────────────────── */}
      <section className="section-pad bg-[#080E1A] relative">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="wrap relative">
          <div className="text-center mb-14">
            <div className="badge badge-indigo mb-4">Two Flagship Tracks</div>
            <h2 className="mb-4">Choose your engineering path</h2>
            <p className="max-w-xl mx-auto">
              Real curricula, real projects, real mentors. Both tracks end with
              a verifiable certificate and a portfolio that proves you can ship.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Web Dev */}
            <div className="card card-elevated overflow-hidden group">
              <div className="relative h-48">
                <Image
                  src="/assets/img/track-web-dev.webp"
                  alt="Web Development track"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/50 to-transparent" />
                <div className="absolute bottom-4 left-5">
                  <span className="badge badge-cyan">Web Development</span>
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
                    <span key={tech} className="text-xs px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.07]" style={{ color: "var(--text-secondary)" }}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>Starting from</div>
                    <div className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                      ₹{webPrograms[0]?.priceInr.toLocaleString("en-IN") ?? "—"}
                      <span className="text-sm font-normal ml-1" style={{ color: "var(--text-muted)" }}>/ 4 weeks</span>
                    </div>
                  </div>
                  <Link href="/internships/web-dev-foundation" className="btn btn-primary btn-sm">
                    Explore Track →
                  </Link>
                </div>
              </div>
            </div>

            {/* AI/ML */}
            <div className="card card-elevated overflow-hidden group">
              <div className="relative h-48">
                <Image
                  src="/assets/img/track-ai-ml.webp"
                  alt="AI & ML track"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/50 to-transparent" />
                <div className="absolute bottom-4 left-5">
                  <span className="badge badge-indigo">AI & Machine Learning</span>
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
                    <span key={tech} className="text-xs px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.07]" style={{ color: "var(--text-secondary)" }}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>Starting from</div>
                    <div className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                      ₹{aiPrograms[0]?.priceInr.toLocaleString("en-IN") ?? "—"}
                      <span className="text-sm font-normal ml-1" style={{ color: "var(--text-muted)" }}>/ 4 weeks</span>
                    </div>
                  </div>
                  <Link href="/internships/aiml-foundation" className="btn btn-primary btn-sm">
                    Explore Track →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link href="/internships" className="btn btn-secondary">
              Compare All Tiers & Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* ── ENTERPRISE SOLUTIONS ──────────────────────────────────── */}
      <section className="section-pad relative">
        <div className="wrap">
          <div className="max-w-2xl mb-14">
            <div className="badge badge-cyan mb-4">Enterprise Engineering</div>
            <h2 className="mb-4">Welcome to Anand Info Media Solutions Pvt Ltd</h2>
            <p className="leading-relaxed">
              At Anand Info Media Solutions, we bridge the gap between cutting-edge
              Artificial Intelligence and robust web deployment. Whether you need custom
              LLM integration, automated workflows, or enterprise cloud hosting, our team
              delivers measurable results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {solutions.map((s) => (
              <div key={s.title} className="card p-6">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: "var(--accent-muted)", color: "var(--accent)" }}
                >
                  {s.icon}
                </div>
                <h3 className="text-base font-semibold mb-2" style={{ color: "var(--text-primary)" }}>{s.title}</h3>
                <p className="text-sm leading-relaxed">{s.desc}</p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
                  style={{ color: "var(--accent)" }}
                >
                  Enquire now
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CASE STUDIES ─────────────────────────────────────────── */}
      <section className="section-pad bg-[#080E1A]">
        <div className="wrap">
          <div className="text-center mb-12">
            <div className="badge badge-cyan mb-4">Client Work</div>
            <h2>Featured deployments & AI projects</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((cs) => (
              <div key={cs.title} className="card p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className={`badge mb-3 ${cs.badgeClass}`}>{cs.badge}</span>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>{cs.client}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold" style={{ color: "var(--accent)" }}>{cs.metric}</div>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>{cs.metricLabel}</div>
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
      <section className="section-pad relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/assets/img/mentorship-studio.webp"
            alt="Mentorship studio"
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, var(--ink-900) 40%, rgba(8,15,30,0.7) 100%)" }} />
        </div>

        <div className="wrap relative z-10">
          <div className="max-w-2xl">
            <div className="badge badge-cyan mb-6">Mentorship-first</div>
            <h2 className="mb-6">Real engineers review every line of code you write</h2>
            <p className="text-lg leading-relaxed mb-10" style={{ color: "var(--text-secondary)" }}>
              Your internship isn&apos;t a video course. Each project is reviewed by
              working engineers with production experience. You get rubric-graded
              feedback, revision rounds, and an approval before certification.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/internships" className="btn btn-primary btn-lg">
                Start your internship
              </Link>
              <a href="tel:9034524029" className="btn btn-secondary btn-lg">
                Call +91 9034524029
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── BLOG ──────────────────────────────────────────────────── */}
      <section className="section-pad bg-[#080E1A]">
        <div className="wrap">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="badge badge-indigo mb-4">Insights</div>
              <h2>Latest from the engineering desk</h2>
            </div>
            <Link href="/blog" className="hidden md:flex btn btn-secondary btn-sm">
              All posts →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <article key={post.slug} className="card p-7 group">
                <div className="flex items-center gap-3 mb-5">
                  <span className="badge badge-cyan text-xs">{post.tag}</span>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>{post.date}</span>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>·</span>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>{post.author}</span>
                </div>
                <h3 className="font-semibold mb-3 group-hover:text-cyan-400 transition-colors leading-snug">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
                  style={{ color: "var(--accent)" }}
                >
                  Read more
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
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
      <section className="section-pad relative">
        <div className="absolute inset-0 bg-grid opacity-25" />
        <div className="wrap relative text-center">
          <h2 className="mb-4">
            Ready to build something{" "}
            <span style={{ color: "var(--accent)" }}>real</span>?
          </h2>
          <p className="text-lg max-w-xl mx-auto mb-10">
            Join the next cohort. Build production systems. Earn a verifiable
            certificate that proves it.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/register" className="btn btn-primary btn-lg">
              Create account
            </Link>
            <Link href="/contact" className="btn btn-secondary btn-lg">
              Talk to our team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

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
    data: {
      title,
      repoUrl,
      userId: session.userId,
      status: "SUBMITTED",
    },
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
