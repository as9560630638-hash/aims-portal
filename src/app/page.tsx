import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { COMPANY, COMPANY_STATS } from "@/lib/companyStats";
import { FadeUp, ScaleIn } from "@/components/ui/motion";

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

export default async function HomePage() {
  const programs = await getPrograms();
  const webPrograms = programs.filter((p) => p.trackSlug === "web-development");
  const aiPrograms  = programs.filter((p) => p.trackSlug === "ai-ml");

  return (
    <>
      {/* ══════════════════════════════════════════════════════
          HERO — Company stats showcase
      ══════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "var(--surface-base)" }}
        aria-label="Hero"
      >
        {/* Floating blobs */}
        <Blob color="var(--yellow)" className="blob-float absolute w-96 h-96 opacity-55"
          style={{ top: "5%", right: "3%", transform: "rotate(-18deg)" }} />
        <Blob color="var(--mint)" className="blob-float-2 absolute w-56 h-56 opacity-30"
          style={{ bottom: "12%", left: "55%", transform: "rotate(22deg)" }} />
        <Blob color="var(--pink)" className="blob-float absolute w-40 h-40 opacity-25"
          style={{ top: "55%", left: "6%", transform: "rotate(-8deg)" }} />

        <div className="wrap relative z-10 pt-28 pb-20 w-full">
          <div className="grid lg:grid-cols-5 gap-10 items-center">

            {/* ── Left: identity + headline + CTA (3 / 5) ── */}
            <div className="lg:col-span-3">
              {/* Trust pill */}
              <div className="hero-in hero-in-1 inline-flex items-center gap-2 mb-7 px-4 py-2 rounded-full border"
                style={{ background: "var(--surface-raised)", borderColor: "var(--border)", boxShadow: "var(--shadow-sm)" }}>
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "var(--mint-mid)" }} />
                <span className="text-xs font-bold" style={{ color: "var(--ink-mid)" }}>
                  Est. {COMPANY.incorporationYear} · CIN {COMPANY.cin} · Haryana & Delhi-NCR
                </span>
              </div>

              <h1 className="hero-in hero-in-2 mb-5 leading-tight" style={{ color: "var(--ink)" }}>
                India&apos;s most experienced{" "}
                <span style={{ background: "var(--yellow)", borderRadius: "10px", padding: "2px 12px", whiteSpace: "nowrap" }}>
                  engineering studio
                </span>
              </h1>

              <p className="hero-in hero-in-3 text-lg max-w-lg mb-9 leading-relaxed" style={{ color: "var(--ink-mid)" }}>
                14 years building production AI & cloud systems. Our internships use
                the same stacks and standards — not toy projects.
              </p>

              <div className="hero-in hero-in-4 flex flex-wrap gap-4">
                <Link href="/internships" className="btn btn-primary btn-lg">
                  View internship tracks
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

            {/* ── Right: big stat showcase (2 / 5) ── */}
            <div className="lg:col-span-2 hero-in hero-in-3">
              {/* Primary stat — 14+ massive */}
              <div className="card card-lift p-7 mb-3"
                style={{ borderTopWidth: "4px", borderTopColor: "var(--yellow)" }}>
                <div
                  className="stat-num"
                  style={{
                    fontSize: "clamp(5rem, 11vw, 7.5rem)",
                    fontWeight: 900,
                    lineHeight: 1,
                    letterSpacing: "-0.045em",
                    color: "var(--ink)",
                  }}
                >
                  {COMPANY.yearsInBusiness}
                </div>
                <div className="text-lg font-bold mt-2" style={{ color: "var(--ink)" }}>
                  Years in tech
                </div>
                <div className="text-sm mt-1" style={{ color: "var(--ink-muted)" }}>
                  Building production software since {COMPANY.incorporationDate}
                </div>
              </div>

              {/* Secondary stats — 3 small cards */}
              <div className="grid grid-cols-3 gap-2.5">
                {COMPANY_STATS.slice(1).map((s, i) => (
                  <div
                    key={s.label}
                    className="card p-4 card-lift"
                    style={{ borderTopWidth: "3px", borderTopColor: s.accent, animationDelay: `${0.5 + i * 0.1}s` }}
                  >
                    <div className="text-xl font-black" style={{ color: "var(--ink)" }}>{s.value}</div>
                    <div className="text-xs font-bold mt-0.5 leading-tight" style={{ color: "var(--ink-mid)" }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          TRACKS — Two flagship internship programs
      ══════════════════════════════════════════════════════ */}
      <section className="section-pad relative overflow-hidden" style={{ background: "var(--surface-section)" }}>
        <Blob color="var(--mint)" className="blob-float-2 absolute w-72 h-72 opacity-30"
          style={{ top: "-8%", right: "-4%" }} />

        <div className="wrap relative z-10">
          <FadeUp className="text-center mb-14">
            <div className="section-rule mx-auto" />
            <div className="badge badge-dark mb-4">Two Flagship Tracks</div>
            <h2 className="mb-3">Choose your engineering path</h2>
            <p className="max-w-lg mx-auto">
              Real curricula, real capstone projects, real mentors. Both tracks end
              with a verifiable certificate and a portfolio that proves you can ship.
            </p>
          </FadeUp>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Web Dev */}
            <ScaleIn delay={0}>
              <TrackCard
                image="/assets/img/track-web-dev.webp"
                badge="badge-mint"
                badgeLabel="Web Development"
                title="Frontend, Full-Stack & Cloud"
                desc="HTML/CSS → React → Next.js → PostgreSQL → Docker → Cloud deployment. Build 5–12 real projects across 4–12 weeks."
                techStack={webPrograms[0]?.techStack.slice(0, 5) ?? ["React", "Next.js", "TypeScript", "PostgreSQL", "Docker"]}
                priceInr={webPrograms[0]?.priceInr}
                href="/internships/web-dev-foundation"
                accentColor="var(--mint)"
              />
            </ScaleIn>

            {/* AI/ML */}
            <ScaleIn delay={100}>
              <TrackCard
                image="/assets/img/track-ai-ml.webp"
                badge="badge-sky"
                badgeLabel="AI & Machine Learning"
                title="Classical ML → Deep Learning → LLMs"
                desc="Python → Pandas → Scikit-learn → PyTorch → HuggingFace → LangChain → production AI APIs. Real datasets, real products."
                techStack={aiPrograms[0]?.techStack.slice(0, 5) ?? ["Python", "PyTorch", "HuggingFace", "LangChain", "FastAPI"]}
                priceInr={aiPrograms[0]?.priceInr}
                href="/internships/aiml-foundation"
                accentColor="var(--sky)"
              />
            </ScaleIn>
          </div>

          <FadeUp className="text-center mt-10" delay={200}>
            <Link href="/internships" className="btn btn-secondary">
              Compare all tiers & pricing →
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PROOF — What we've built for clients
      ══════════════════════════════════════════════════════ */}
      <section className="section-pad" style={{ background: "var(--surface-base)" }}>
        <div className="wrap">
          <FadeUp className="mb-12">
            <div className="section-rule" />
            <div className="badge badge-pink mb-4">Client Work Since 2012</div>
            <h2 className="max-w-xl">
              The same production stacks{" "}
              <span style={{ background: "var(--pink)", borderRadius: "8px", padding: "2px 10px" }}>
                your internship teaches
              </span>
            </h2>
          </FadeUp>

          <div className="grid md:grid-cols-2 gap-6">
            <FadeUp delay={0}>
              <ProofCard
                badge="Web Deployment"
                client="ShopKart Retail"
                title="AutoScale E-Commerce Cloud"
                desc="Migrated a high-traffic retail platform to a load-balanced Kubernetes cluster with zero planned downtime."
                metric="99.99%"
                metricLabel="Uptime SLA"
                accent="var(--mint)"
              />
            </FadeUp>
            <FadeUp delay={110}>
              <ProofCard
                badge="AI Solution"
                client="FinCorp India"
                title="FinBot AI Assistant"
                desc="NLP-driven customer support assistant reducing ticket resolution time significantly."
                metric="65%"
                metricLabel="Faster resolution"
                accent="var(--sky)"
              />
            </FadeUp>
          </div>

          {/* Company proof strip */}
          <FadeUp delay={200} className="mt-8">
            <div className="card p-5 flex flex-wrap items-center gap-6">
              {[
                { label: "10 curriculum modules", icon: "📚" },
                { label: "24/7 engineering support", icon: "🛠" },
                { label: "3 core practices", icon: "⚙️" },
                { label: "100% project-evaluated certs", icon: "🎓" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-sm font-semibold"
                  style={{ color: "var(--ink-mid)" }}>
                  <span>{item.icon}</span>
                  {item.label}
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          MENTORSHIP CTA — Yellow high-contrast band
      ══════════════════════════════════════════════════════ */}
      <section className="section-pad relative overflow-hidden" style={{ background: "var(--yellow)" }}>
        <Blob color="rgba(255,255,255,0.45)" className="blob-float absolute w-80 h-80"
          style={{ top: "-20%", right: "8%" }} />
        <Blob color="rgba(255,255,255,0.25)" className="blob-float-2 absolute w-52 h-52"
          style={{ bottom: "-20%", left: "2%" }} />

        <div className="wrap relative z-10">
          <FadeUp className="max-w-2xl">
            <div className="badge badge-dark mb-6">Mentorship-first</div>
            <h2 className="mb-5" style={{ color: "var(--ink)", fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>
              Real engineers review every line of code you write
            </h2>
            <p className="text-lg leading-relaxed mb-8" style={{ color: "var(--ink-mid)" }}>
              Your internship isn&apos;t a video course. Each project is reviewed by
              working engineers with production experience — rubric-graded feedback,
              revision rounds, and an approval before certification.
            </p>

            {/* Key reassurances */}
            <div className="flex flex-wrap gap-3 mb-10">
              {[
                "No pre-recorded content",
                "Real project reviews",
                "Verifiable certificate",
                "INR transparent pricing",
              ].map((point) => (
                <span
                  key={point}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-semibold"
                  style={{ background: "rgba(255,255,255,0.7)", color: "var(--ink)" }}
                >
                  <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                  {point}
                </span>
              ))}
            </div>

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
          </FadeUp>
        </div>
      </section>
    </>
  );
}

/* ─── Track card ──────────────────────────────────────────── */
function TrackCard({
  image, badge, badgeLabel, title, desc, techStack, priceInr, href, accentColor,
}: {
  image: string; badge: string; badgeLabel: string; title: string; desc: string;
  techStack: string[]; priceInr?: number; href: string; accentColor: string;
}) {
  return (
    <div className="card card-elevated overflow-hidden h-full flex flex-col group"
      style={{ borderTopWidth: "4px", borderTopColor: accentColor }}>
      <div className="relative h-44 overflow-hidden flex-shrink-0">
        <Image src={image} alt={`${badgeLabel} track`} fill
          className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(247,244,240,0.95) 0%, rgba(247,244,240,0.2) 60%, transparent 100%)" }} />
        <div className="absolute bottom-3 left-5">
          <span className={`badge ${badge}`}>{badgeLabel}</span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="mb-2 leading-snug" style={{ color: "var(--ink)" }}>{title}</h3>
        <p className="text-sm mb-5 leading-relaxed flex-1" style={{ color: "var(--ink-mid)" }}>{desc}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {techStack.map((t) => (
            <span key={t} className="text-xs px-2.5 py-1 rounded-full font-semibold"
              style={{ background: "var(--surface-section)", color: "var(--ink-mid)", border: "1.5px solid var(--border)" }}>
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4"
          style={{ borderTop: "1.5px solid var(--border)" }}>
          {priceInr ? (
            <div>
              <div className="text-xs mb-0.5" style={{ color: "var(--ink-muted)" }}>Starting from</div>
              <div className="text-xl font-black" style={{ color: "var(--ink)" }}>
                ₹{priceInr.toLocaleString("en-IN")}
                <span className="text-sm font-semibold ml-1" style={{ color: "var(--ink-muted)" }}>/ 4 wks</span>
              </div>
            </div>
          ) : (
            <div />
          )}
          <Link href={href} className="btn btn-primary btn-sm">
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
  );
}

/* ─── Proof / case study card ─────────────────────────────── */
function ProofCard({
  badge, client, title, desc, metric, metricLabel, accent,
}: {
  badge: string; client: string; title: string; desc: string;
  metric: string; metricLabel: string; accent: string;
}) {
  return (
    <div className="card card-lift p-7 h-full flex flex-col"
      style={{ borderTopWidth: "4px", borderTopColor: accent }}>
      <div className="flex items-start justify-between mb-5">
        <div>
          <span className="badge mb-2"
            style={{ background: accent, color: "var(--ink)", border: "none" }}>
            {badge}
          </span>
          <div className="text-xs font-semibold mt-1" style={{ color: "var(--ink-muted)" }}>{client}</div>
        </div>
        <div className="text-right flex-shrink-0 ml-4">
          <div className="font-black leading-none" style={{ color: "var(--ink)", fontSize: "clamp(2rem, 5vw, 3rem)" }}>
            {metric}
          </div>
          <div className="text-xs font-semibold mt-1" style={{ color: "var(--ink-muted)" }}>{metricLabel}</div>
        </div>
      </div>
      <h3 className="mb-2" style={{ color: "var(--ink)" }}>{title}</h3>
      <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--ink-mid)" }}>{desc}</p>
    </div>
  );
}

/* ─── Blob — organic pastel shape ─────────────────────────── */
function Blob({
  color, className, style,
}: {
  color: string; className?: string; style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 200 200" className={className}
      style={{ ...style, fill: color, pointerEvents: "none" }} aria-hidden="true">
      <path transform="translate(100 100)"
        d="M42.7,-61.4C55.5,-54.4,66.3,-42.4,70.9,-28.3C75.5,-14.2,73.9,2.1,68.4,16.7C63,31.3,53.7,44.1,42.1,53.4C30.6,62.7,16.7,68.5,0.4,68.1C-16,67.7,-32,61.1,-44.6,51.5C-57.2,41.9,-66.4,29.4,-70.4,15C-74.4,0.6,-73.1,-15.7,-65.9,-28.9C-58.7,-42.1,-45.5,-52.1,-31.7,-58.8C-17.9,-65.5,-3.4,-68.9,8.9,-67.4C21.2,-65.9,29.9,-68.5,42.7,-61.4Z" />
    </svg>
  );
}
