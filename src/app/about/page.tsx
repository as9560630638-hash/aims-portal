import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COMPANY, ABOUT_STATS } from "@/lib/companyStats";
import { FadeUp, ScaleIn } from "@/components/ui/motion";

export const metadata: Metadata = {
  title: "About AIMS — Anand Info Media Solutions Pvt Ltd · Est. 2012",
  description:
    "Incorporated August 2012 (CIN U72400HR2012PTC046859). Enterprise AI, cloud, and web development studio in Haryana & Delhi-NCR. Training the next generation of production engineers.",
};

const pillars = [
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Enterprise AI & LLM Integration",
    desc: "Custom language models, predictive analytics, and autonomous agent workflows.",
    accent: "var(--sky)",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
    title: "99.99% Uptime Cloud Deployment",
    desc: "Zero-downtime CI/CD pipelines, Kubernetes orchestration, and global CDN delivery.",
    accent: "var(--mint)",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    title: "Scalable Full-Stack Architecture",
    desc: "Next.js, TypeScript, Prisma, PostgreSQL — production systems designed for growth.",
    accent: "var(--yellow)",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
    title: "24/7 Dedicated Technical Support",
    desc: "Direct engineering desk access — real engineers, not scripts.",
    accent: "var(--pink)",
  },
];

const timeline = [
  { year: "2012", event: "Incorporated as Anand Info Media Solutions Pvt Ltd", detail: `Reg No. ${COMPANY.registrationNo} · ${COMPANY.incorporationDate}` },
  { year: "2015", event: "First enterprise cloud deployment", detail: "Load-balanced infrastructure serving 50K+ daily users" },
  { year: "2019", event: "AI division launched", detail: "NLP and predictive analytics for FinTech clients" },
  { year: "2023", event: "Internship academy opened", detail: "Web Development & AI/ML tracks — production-grade curriculum" },
  { year: "2026", event: "14+ years · still building", detail: COMPANY.location },
];

const directors = [
  { name: "Jyotish Khanna", role: "Founder & Managing Director" },
  { name: "Chirag Maidan", role: "Director" },
  { name: "Yudhishter Kumar", role: "Director" },
];

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="pt-28 pb-16 relative overflow-hidden" style={{ background: "var(--surface-base)" }}>
        <div className="absolute inset-0 bg-grid" style={{ opacity: 0.4 }} />
        <svg viewBox="0 0 200 200" className="blob-float absolute w-96 h-96 opacity-50 pointer-events-none"
          style={{ top: "-5%", right: "-8%", fill: "var(--yellow)", transform: "rotate(-15deg)" }} aria-hidden="true">
          <path transform="translate(100 100)"
            d="M42.7,-61.4C55.5,-54.4,66.3,-42.4,70.9,-28.3C75.5,-14.2,73.9,2.1,68.4,16.7C63,31.3,53.7,44.1,42.1,53.4C30.6,62.7,16.7,68.5,0.4,68.1C-16,67.7,-32,61.1,-44.6,51.5C-57.2,41.9,-66.4,29.4,-70.4,15C-74.4,0.6,-73.1,-15.7,-65.9,-28.9C-58.7,-42.1,-45.5,-52.1,-31.7,-58.8C-17.9,-65.5,-3.4,-68.9,8.9,-67.4C21.2,-65.9,29.9,-68.5,42.7,-61.4Z" />
        </svg>
        <div className="wrap relative">
          <div className="badge badge-sky mb-5 hero-in hero-in-1">About AIMS</div>
          <h1 className="max-w-3xl mb-5 hero-in hero-in-2" style={{ color: "var(--ink)" }}>
            India&apos;s engineering studio,{" "}
            <span style={{ background: "var(--yellow)", borderRadius: "10px", padding: "2px 12px" }}>
              building since 2012
            </span>
          </h1>
          <p className="text-lg max-w-2xl mb-6 hero-in hero-in-3" style={{ color: "var(--ink-mid)" }}>
            {COMPANY.legalName} — incorporated {COMPANY.incorporationDate} in {COMPANY.location}.
            Enterprise AI, cloud infrastructure, and full-stack products. Now training the
            engineers who build them.
          </p>
          <div className="hero-in hero-in-4 inline-flex items-center gap-2 px-4 py-2 rounded-full border"
            style={{ background: "var(--surface-raised)", borderColor: "var(--border)", boxShadow: "var(--shadow-sm)" }}>
            <span className="w-2 h-2 rounded-full" style={{ background: "var(--mint-mid)" }} />
            <span className="text-xs font-bold" style={{ color: "var(--ink-mid)" }}>
              MCA Verified · CIN: {COMPANY.cin}
            </span>
          </div>
        </div>
      </section>

      {/* ── Heritage stats ─────────────────────────────────────── */}
      <section className="section-pad" style={{ background: "var(--surface-section)" }}>
        <div className="wrap">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_STATS.map((s, i) => (
              <ScaleIn key={s.label} delay={i * 80}>
                <div className="card card-lift p-6 text-center">
                  <div className="text-3xl font-black mb-1" style={{ color: "var(--ink)" }}>{s.value}</div>
                  <div className="text-sm font-bold mb-1" style={{ color: "var(--ink)" }}>{s.label}</div>
                  <div className="text-xs font-semibold" style={{ color: "var(--ink-muted)" }}>{s.sub}</div>
                </div>
              </ScaleIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who we are ─────────────────────────────────────────── */}
      <section className="section-pad" style={{ background: "var(--surface-base)" }}>
        <div className="wrap">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeUp>
              <div className="badge badge-mint mb-5">Our Story</div>
              <h2 className="mb-6" style={{ color: "var(--ink)" }}>Who we are</h2>
              <p className="leading-relaxed mb-5" style={{ color: "var(--ink-mid)" }}>
                Founded with a vision to democratize enterprise-grade AI and seamless
                web deployment, {COMPANY.shortName} has helped startups
                and established enterprises scale securely since {COMPANY.incorporationYear}. Our core
                strength lies in combining modern full-stack engineering with predictive AI models.
              </p>
              <p className="leading-relaxed mb-8" style={{ color: "var(--ink-mid)" }}>
                Today we run two parallel operations: our enterprise engineering
                practice and our internship academy — training the next generation of
                production engineers using the same systems we build for clients.
              </p>
              <div className="p-5 rounded-xl border-l-4"
                style={{ background: "var(--surface-section)", borderLeftColor: "var(--mint)" }}>
                <p className="text-sm leading-relaxed" style={{ color: "var(--ink-mid)" }}>
                  <strong style={{ color: "var(--ink)" }}>Engineering desk:</strong>{" "}
                  Call us directly at{" "}
                  <a href={`tel:${COMPANY.phone.replace(/\D/g, "")}`}
                    className="font-mono font-bold transition-opacity hover:opacity-70"
                    style={{ color: "var(--ink)" }}>
                    {COMPANY.phone}
                  </a>
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={120}>
              <div className="relative h-72 lg:h-96 rounded-2xl overflow-hidden">
                <Image
                  src="/assets/img/mentorship-studio.webp"
                  alt="AIMS engineering team"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(247,244,240,0.6) 0%, transparent 60%)" }} />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Company heritage ───────────────────────────────────── */}
      <section className="section-pad" style={{ background: "var(--surface-section)" }}>
        <div className="wrap">
          <div className="grid lg:grid-cols-2 gap-12">

            {/* Timeline */}
            <FadeUp>
              <div className="badge badge-yellow mb-5">Company Heritage</div>
              <h2 className="mb-6" style={{ color: "var(--ink)" }}>Rooted in Haryana since 2012</h2>
              <div className="space-y-4">
                {timeline.map((item, i) => (
                  <div key={item.year} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center font-black text-xs flex-shrink-0"
                        style={{ background: "var(--yellow)", color: "var(--ink)" }}>
                        {item.year.slice(2)}
                      </div>
                      {i < timeline.length - 1 && (
                        <div className="w-px flex-1 mt-1" style={{ background: "var(--border)" }} />
                      )}
                    </div>
                    <div className="pb-4">
                      <div className="font-bold text-sm mb-0.5" style={{ color: "var(--ink)" }}>{item.event}</div>
                      <div className="text-xs" style={{ color: "var(--ink-muted)" }}>{item.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </FadeUp>

            {/* Directors + Registration */}
            <FadeUp delay={120}>
              <div className="badge badge-pink mb-5">Leadership</div>
              <h2 className="mb-6" style={{ color: "var(--ink)" }}>The team behind AIMS</h2>
              <div className="space-y-3 mb-7">
                {directors.map((d) => (
                  <div key={d.name} className="card card-lift p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-full flex items-center justify-center font-black text-sm flex-shrink-0"
                      style={{ background: "var(--surface-section)", color: "var(--ink)" }}>
                      {d.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-sm" style={{ color: "var(--ink)" }}>{d.name}</div>
                      <div className="text-xs font-semibold" style={{ color: "var(--ink-muted)" }}>{d.role}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="card p-5">
                <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--ink-muted)" }}>
                  Registered Company
                </div>
                <dl className="space-y-2">
                  {[
                    { label: "Legal Name", value: COMPANY.legalName },
                    { label: "CIN", value: COMPANY.cin },
                    { label: "Incorporated", value: COMPANY.incorporationDate },
                    { label: "Location", value: COMPANY.location },
                  ].map((row) => (
                    <div key={row.label} className="flex gap-2 text-xs">
                      <dt className="font-semibold flex-shrink-0 w-24" style={{ color: "var(--ink-muted)" }}>{row.label}</dt>
                      <dd className="font-mono" style={{ color: "var(--ink)" }}>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </FadeUp>

          </div>
        </div>
      </section>

      {/* ── Why choose us ──────────────────────────────────────── */}
      <section className="section-pad" style={{ background: "var(--surface-base)" }}>
        <div className="wrap">
          <FadeUp className="text-center mb-12">
            <div className="badge badge-sky mb-4">What we do</div>
            <h2 style={{ color: "var(--ink)" }}>Why choose AIMS</h2>
          </FadeUp>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p, i) => (
              <ScaleIn key={p.title} delay={i * 80}>
                <div className="card card-lift p-6 text-center h-full" style={{ borderTopWidth: "3px", borderTopColor: p.accent }}>
                  <div className="w-11 h-11 rounded-2xl flex items-center justify-center mx-auto mb-4"
                    style={{ background: "var(--surface-section)", color: "var(--ink)" }}>
                    {p.icon}
                  </div>
                  <h3 className="font-bold mb-2 text-sm leading-snug" style={{ color: "var(--ink)" }}>{p.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--ink-muted)" }}>{p.desc}</p>
                </div>
              </ScaleIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────── */}
      <section className="section-pad relative overflow-hidden" style={{ background: "var(--yellow)" }}>
        <svg viewBox="0 0 200 200" className="blob-float absolute w-80 h-80 opacity-30 pointer-events-none"
          style={{ top: "-20%", right: "5%", fill: "rgba(255,255,255,0.6)", transform: "rotate(10deg)" }} aria-hidden="true">
          <path transform="translate(100 100)"
            d="M42.7,-61.4C55.5,-54.4,66.3,-42.4,70.9,-28.3C75.5,-14.2,73.9,2.1,68.4,16.7C63,31.3,53.7,44.1,42.1,53.4C30.6,62.7,16.7,68.5,0.4,68.1C-16,67.7,-32,61.1,-44.6,51.5C-57.2,41.9,-66.4,29.4,-70.4,15C-74.4,0.6,-73.1,-15.7,-65.9,-28.9C-58.7,-42.1,-45.5,-52.1,-31.7,-58.8C-17.9,-65.5,-3.4,-68.9,8.9,-67.4C21.2,-65.9,29.9,-68.5,42.7,-61.4Z" />
        </svg>
        <div className="wrap relative">
          <FadeUp>
            <h2 className="mb-4" style={{ color: "var(--ink)" }}>Work with us or learn from us</h2>
            <p className="max-w-lg mb-8" style={{ color: "var(--ink-mid)" }}>
              Whether you need enterprise AI solutions or want to build your engineering
              career with us — we&apos;re available.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn btn-primary btn-lg">
                Get in touch
                <span className="arrow-pill" aria-hidden="true">
                  <svg width="11" height="11" fill="none" stroke="#111" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </Link>
              <Link href="/internships" className="btn btn-secondary btn-lg">View internships</Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
