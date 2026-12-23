import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { COMPANY, COMPANY_STATS } from "@/lib/companyStats";
import { FadeUp, ScaleIn } from "@/components/ui/motion";
import {
  Blob1, Blob2, Blob3, Blob4,
  Sparkle, Squiggle, HandCircle, DotTrail, Zigzag, PlusMark, CurvedArrow, Underline,
} from "@/components/ui/decor";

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
          HERO — Stats & identity, visually rich
      ══════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-screen flex flex-col justify-between overflow-hidden"
        style={{ background: "var(--surface-base)" }}
        aria-label="Hero"
      >
        {/* Background dot grid */}
        <div className="bg-grid absolute inset-0" style={{ opacity: 0.6 }} />

        {/* Organic blobs — fully visible inside the frame */}
        <Blob1 color="var(--yellow)"
          className="drift absolute w-[26rem] h-[26rem] opacity-55"
          style={{ top: "-4rem", right: "-6rem" }} />
        <Blob3 color="var(--mint)"
          className="drift-2 absolute w-56 h-56 opacity-40"
          style={{ bottom: "6rem", left: "-3rem" }} />
        <Blob4 color="var(--pink)"
          className="drift-3 absolute w-44 h-44 opacity-35"
          style={{ top: "45%", right: "8%" }} />

        {/* Scattered sparkles & doodles */}
        <Sparkle className="twinkle absolute w-6 h-6" color="var(--yellow-mid)"
          style={{ top: "18%", left: "48%" }} />
        <Sparkle className="twinkle-2 absolute w-4 h-4" color="var(--pink-mid)"
          style={{ top: "38%", left: "18%" }} />
        <Sparkle className="twinkle-3 absolute w-5 h-5" color="var(--sky-mid)"
          style={{ top: "62%", right: "22%" }} />
        <PlusMark className="wobble absolute w-5 h-5 opacity-50" color="var(--ink-muted)"
          style={{ top: "28%", left: "8%" }} />
        <PlusMark className="wobble-2 absolute w-4 h-4 opacity-50" color="var(--ink-muted)"
          style={{ top: "70%", left: "52%" }} />
        <Zigzag className="absolute w-16 opacity-50" color="var(--mint-mid)"
          style={{ top: "35%", right: "15%" }} />
        <DotTrail className="absolute w-24 opacity-60" color="var(--sky-mid)"
          style={{ top: "76%", left: "12%" }} />

        <div className="wrap relative z-10 pt-32 pb-8 flex-1 flex flex-col justify-center">
          <div className="max-w-4xl">
            {/* Trust pill */}
            <div className="hero-in hero-in-1 inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border"
              style={{ background: "var(--surface-raised)", borderColor: "var(--border-raised)", boxShadow: "var(--shadow-sm)" }}>
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "var(--mint-mid)" }} />
              <span className="text-xs font-bold" style={{ color: "var(--ink-mid)" }}>
                MCA Verified · Est. 2012 · CIN {COMPANY.cin}
              </span>
            </div>

            {/* Headline — massive with hand-circled phrase */}
            <h1
              className="hero-in hero-in-2 mb-7 leading-[1.05]"
              style={{ fontSize: "clamp(2.75rem, 7vw, 5rem)", letterSpacing: "-0.03em", color: "var(--ink)" }}
            >
              Train with India&apos;s most experienced{" "}
              <span className="relative inline-block">
                <span className="relative z-10">engineering studio</span>
                <HandCircle
                  color="var(--yellow-mid)"
                  className="absolute wobble pointer-events-none"
                  style={{
                    inset: "-6% -3% -8% -3%",
                    width: "106%", height: "116%", zIndex: 0,
                  }}
                />
              </span>
              .
            </h1>

            {/* Subtext */}
            <p
              className="hero-in hero-in-3 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed"
              style={{ color: "var(--ink-mid)" }}
            >
              14 years of production AI & cloud systems. Our internships use
              the same stacks and standards our engineers deploy to clients —
              not toy projects, not pre-canned sandboxes.
            </p>

            {/* CTAs */}
            <div className="hero-in hero-in-4 flex flex-wrap gap-4 items-center">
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

              {/* Curved arrow pointing to CTA */}
              <div className="relative hidden md:block ml-2">
                <CurvedArrow className="w-20 h-12 wobble" color="var(--ink-muted)"
                  style={{ transform: "scaleX(-1) rotate(-20deg)" }} />
                <span className="absolute -top-1 -left-24 text-xs italic font-semibold whitespace-nowrap"
                  style={{ color: "var(--ink-muted)", fontFamily: "var(--font-mono)" }}>
                  start here →
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Hero stats bar — full width at bottom ──────────── */}
        <div className="wrap relative z-10 pb-12">
          <div className="hero-in hero-in-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {COMPANY_STATS.map((s) => (
              <div key={s.label}
                className="card card-lift relative p-5 overflow-hidden"
                style={{ borderTopWidth: "4px", borderTopColor: s.accent }}>
                <div className="font-black leading-none mb-2"
                  style={{
                    color: "var(--ink)",
                    fontSize: "clamp(2.25rem, 4.5vw, 3.25rem)",
                    letterSpacing: "-0.035em",
                  }}>
                  {s.value}
                </div>
                <div className="text-sm font-bold" style={{ color: "var(--ink)" }}>{s.label}</div>
                <div className="text-xs font-semibold mt-0.5" style={{ color: "var(--ink-muted)" }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          TRACKS — alternating-layout program cards
      ══════════════════════════════════════════════════════ */}
      <section className="section-pad relative overflow-hidden" style={{ background: "var(--surface-section)" }}>
        <Blob2 color="var(--sky)" className="drift-2 absolute w-72 h-72 opacity-30"
          style={{ top: "6rem", right: "-4rem" }} />
        <Blob1 color="var(--pink)" className="drift-3 absolute w-56 h-56 opacity-28"
          style={{ bottom: "4rem", left: "-3rem" }} />

        <div className="wrap relative z-10">
          <FadeUp className="mb-16 text-center max-w-2xl mx-auto">
            <div className="section-rule mx-auto" />
            <div className="badge badge-dark mb-4">Two Flagship Tracks</div>
            <h2 className="mb-3">
              Choose your{" "}
              <span className="relative inline-block">
                <span className="relative z-10">engineering path</span>
                <Underline color="var(--yellow-mid)" className="absolute -bottom-2 left-0 w-full h-3" />
              </span>
            </h2>
            <p>
              Real curricula, real capstone projects, real mentor reviews. Both tracks
              end with a verifiable certificate and a portfolio that proves you can ship.
            </p>
          </FadeUp>

          {/* Web Dev — image LEFT */}
          <ScaleIn delay={0}>
            <TrackRow
              reverse={false}
              image="/assets/img/track-web-dev.webp"
              badge="badge-mint"
              badgeLabel="Web Development"
              title="Frontend, Full-Stack & Cloud"
              desc="HTML/CSS → React → Next.js → PostgreSQL → Docker → Cloud deployment. Build 5–12 real projects across 4–12 weeks under mentor review."
              techStack={webPrograms[0]?.techStack.slice(0, 6) ?? ["HTML/CSS", "React", "Next.js", "TypeScript", "PostgreSQL", "Docker"]}
              bullets={[
                "GeeksforGeeks-style written tutorials",
                "Mandatory capstone with rubric grading",
                "Deploy to real cloud infrastructure",
              ]}
              priceInr={webPrograms[0]?.priceInr}
              href="/internships/web-dev-foundation"
              accentColor="var(--mint)"
              accentShape={<Blob3 color="var(--mint)" className="drift absolute w-32 h-32 opacity-40" style={{ top: "-2rem", right: "-2rem" }} />}
            />
          </ScaleIn>

          {/* AI/ML — image RIGHT */}
          <div className="mt-10">
            <ScaleIn delay={100}>
              <TrackRow
                reverse={true}
                image="/assets/img/track-ai-ml.webp"
                badge="badge-sky"
                badgeLabel="AI & Machine Learning"
                title="Classical ML → Deep Learning → LLMs"
                desc="Python → Pandas → Scikit-learn → PyTorch → HuggingFace → LangChain → production AI APIs. Real datasets. Real products."
                techStack={aiPrograms[0]?.techStack.slice(0, 6) ?? ["Python", "Pandas", "PyTorch", "HuggingFace", "LangChain", "FastAPI"]}
                bullets={[
                  "Measured ROI on real AI workloads",
                  "Train, eval, deploy — full lifecycle",
                  "Agent frameworks & RAG pipelines",
                ]}
                priceInr={aiPrograms[0]?.priceInr}
                href="/internships/aiml-foundation"
                accentColor="var(--sky)"
                accentShape={<Blob4 color="var(--sky)" className="drift-2 absolute w-32 h-32 opacity-40" style={{ bottom: "-2rem", left: "-2rem" }} />}
              />
            </ScaleIn>
          </div>

          <FadeUp className="text-center mt-12" delay={150}>
            <Link href="/internships" className="btn btn-secondary">
              Compare all tiers & pricing →
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PROOF — big-metric case studies
      ══════════════════════════════════════════════════════ */}
      <section className="section-pad relative overflow-hidden" style={{ background: "var(--surface-base)" }}>
        <Sparkle className="twinkle absolute w-7 h-7" color="var(--yellow-mid)"
          style={{ top: "15%", right: "8%" }} />
        <Sparkle className="twinkle-2 absolute w-5 h-5" color="var(--pink-mid)"
          style={{ bottom: "10%", left: "3%" }} />

        <div className="wrap relative z-10">
          <FadeUp className="mb-14 max-w-2xl">
            <div className="section-rule" />
            <div className="badge badge-pink mb-4">Client Work Since 2012</div>
            <h2 className="leading-tight">
              The same production stacks{" "}
              <span className="text-highlight">your internship teaches</span>.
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
                decoration={<Blob1 color="var(--mint)" className="absolute w-28 h-28 opacity-25 drift" style={{ bottom: "-1rem", right: "-1rem" }} />}
              />
            </FadeUp>
            <FadeUp delay={110}>
              <ProofCard
                badge="AI Solution"
                client="FinCorp India"
                title="FinBot AI Assistant"
                desc="NLP-driven customer support assistant reducing ticket resolution time by 65% with zero human handoff for FAQ."
                metric="65%"
                metricLabel="Faster resolution"
                accent="var(--sky)"
                decoration={<Blob2 color="var(--sky)" className="absolute w-28 h-28 opacity-25 drift-2" style={{ top: "-1rem", left: "-1rem" }} />}
              />
            </FadeUp>
          </div>

          {/* Compact fact strip */}
          <FadeUp delay={220} className="mt-10">
            <div className="card p-6 flex flex-wrap items-center justify-around gap-6"
              style={{ borderTopWidth: "3px", borderTopColor: "var(--yellow)" }}>
              {[
                { num: "10", label: "Curriculum modules", sub: "5 Web Dev + 5 AI/ML" },
                { num: "3", label: "Core practices", sub: "AI · Cloud · Web Dev" },
                { num: "24/7", label: "Engineering support", sub: "Direct desk access" },
                { num: "100%", label: "Verifiable certs", sub: "/verify/[code] URL" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="text-3xl font-black leading-none mb-1" style={{ color: "var(--ink)", letterSpacing: "-0.03em" }}>
                    {item.num}
                  </div>
                  <div className="text-xs font-bold" style={{ color: "var(--ink)" }}>{item.label}</div>
                  <div className="text-xs" style={{ color: "var(--ink-muted)" }}>{item.sub}</div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          MENTORSHIP CTA — Yellow band, truthful claims
      ══════════════════════════════════════════════════════ */}
      <section className="section-pad relative overflow-hidden" style={{ background: "var(--yellow)" }}>
        <Blob2 color="rgba(255,255,255,0.5)" className="drift absolute w-[22rem] h-[22rem]"
          style={{ top: "-5rem", right: "-3rem" }} />
        <Blob4 color="rgba(255,255,255,0.3)" className="drift-2 absolute w-56 h-56"
          style={{ bottom: "-4rem", left: "-3rem" }} />
        <Sparkle className="twinkle absolute w-6 h-6" color="var(--ink)"
          style={{ top: "22%", left: "48%" }} />
        <Sparkle className="twinkle-2 absolute w-5 h-5 opacity-60" color="var(--ink)"
          style={{ top: "60%", right: "12%" }} />

        <div className="wrap relative z-10">
          <FadeUp className="max-w-3xl">
            <div className="badge badge-dark mb-6">Mentorship-first</div>
            <h2 className="mb-5"
              style={{ color: "var(--ink)", fontSize: "clamp(1.875rem, 4.5vw, 3rem)", letterSpacing: "-0.025em" }}>
              Real engineers review every line of code{" "}
              <span className="relative inline-block">
                <span className="relative z-10">you write</span>
                <Underline color="var(--ink)" className="absolute -bottom-2 left-0 w-full h-3" />
              </span>
            </h2>
            <p className="text-lg leading-relaxed mb-8" style={{ color: "var(--ink-mid)" }}>
              You get written tutorials <em>and</em> live mentor reviews — not just videos.
              Every project is graded against a rubric. You iterate until it&apos;s production-ready,
              then we approve your certificate.
            </p>

            {/* Truthful reassurances */}
            <div className="flex flex-wrap gap-3 mb-10">
              {[
                "1-on-1 project reviews",
                "Rubric-graded feedback",
                "Verifiable certificates",
                "Transparent INR pricing",
                "24/7 engineering desk",
              ].map((point) => (
                <span
                  key={point}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold"
                  style={{ background: "rgba(255,255,255,0.7)", color: "var(--ink)", border: "1.5px solid rgba(0,0,0,0.08)" }}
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

/* ─── Track row — alternating image + content layout ─────── */
function TrackRow({
  reverse, image, badge, badgeLabel, title, desc, techStack, bullets, priceInr, href, accentColor, accentShape,
}: {
  reverse: boolean;
  image: string;
  badge: string;
  badgeLabel: string;
  title: string;
  desc: string;
  techStack: string[];
  bullets: string[];
  priceInr?: number;
  href: string;
  accentColor: string;
  accentShape?: React.ReactNode;
}) {
  return (
    <div className="card card-elevated overflow-hidden relative"
      style={{ borderTopWidth: "4px", borderTopColor: accentColor }}>
      {accentShape}
      <div className="grid lg:grid-cols-2 gap-0">
        {/* Image */}
        <div className={`relative h-56 lg:h-auto overflow-hidden ${reverse ? "lg:order-2" : ""}`}>
          <Image src={image} alt={`${badgeLabel} track`} fill
            className="object-cover transition-transform duration-700 hover:scale-105" />
          <div className="absolute inset-0"
            style={{ background: "linear-gradient(to top, rgba(255,255,255,0.25), transparent)" }} />
          <div className="absolute top-4 left-4">
            <span className={`badge ${badge}`}>{badgeLabel}</span>
          </div>
        </div>

        {/* Content */}
        <div className={`p-7 lg:p-10 flex flex-col ${reverse ? "lg:order-1" : ""}`}>
          <h3 className="mb-3 leading-snug" style={{ color: "var(--ink)" }}>{title}</h3>
          <p className="text-sm mb-5 leading-relaxed" style={{ color: "var(--ink-mid)" }}>{desc}</p>

          <ul className="space-y-2 mb-6">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm" style={{ color: "var(--ink-mid)" }}>
                <svg width="16" height="16" fill="none" stroke="var(--ink)" strokeWidth="2.5" viewBox="0 0 24 24"
                  className="flex-shrink-0 mt-0.5">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 mb-6">
            {techStack.map((t) => (
              <span key={t} className="text-xs px-2.5 py-1 rounded-full font-semibold"
                style={{ background: "var(--surface-section)", color: "var(--ink-mid)", border: "1.5px solid var(--border)" }}>
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between mt-auto pt-5"
            style={{ borderTop: "1.5px solid var(--border)" }}>
            {priceInr ? (
              <div>
                <div className="text-xs mb-0.5" style={{ color: "var(--ink-muted)" }}>Starting from</div>
                <div className="text-2xl font-black" style={{ color: "var(--ink)" }}>
                  ₹{priceInr.toLocaleString("en-IN")}
                  <span className="text-sm font-semibold ml-1" style={{ color: "var(--ink-muted)" }}>/ 4 wks</span>
                </div>
              </div>
            ) : (
              <div />
            )}
            <Link href={href} className="btn btn-primary">
              Explore
              <span className="arrow-pill" style={{ width: "22px", height: "22px" }} aria-hidden="true">
                <svg width="10" height="10" fill="none" stroke="#111" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Case-study / proof card — big metric treatment ─────── */
function ProofCard({
  badge, client, title, desc, metric, metricLabel, accent, decoration,
}: {
  badge: string; client: string; title: string; desc: string;
  metric: string; metricLabel: string; accent: string; decoration?: React.ReactNode;
}) {
  return (
    <div className="card card-lift p-8 h-full flex flex-col relative overflow-hidden"
      style={{ borderTopWidth: "4px", borderTopColor: accent }}>
      {decoration}
      <div className="relative z-10 flex items-start justify-between mb-6">
        <div>
          <span className="badge mb-2"
            style={{ background: accent, color: "var(--ink)", border: "none" }}>
            {badge}
          </span>
          <div className="text-xs font-bold mt-2 uppercase tracking-widest" style={{ color: "var(--ink-muted)" }}>
            {client}
          </div>
        </div>
        <div className="text-right flex-shrink-0 ml-4">
          <div className="font-black leading-none" style={{
            color: "var(--ink)",
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
            letterSpacing: "-0.04em",
          }}>
            {metric}
          </div>
          <div className="text-xs font-semibold mt-1" style={{ color: "var(--ink-muted)" }}>
            {metricLabel}
          </div>
        </div>
      </div>
      <h3 className="mb-3 relative z-10" style={{ color: "var(--ink)" }}>{title}</h3>
      <p className="text-sm leading-relaxed flex-1 relative z-10" style={{ color: "var(--ink-mid)" }}>{desc}</p>
    </div>
  );
}
