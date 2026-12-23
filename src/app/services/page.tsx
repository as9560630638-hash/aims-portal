import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services — End-to-End AI & Web Engineering",
  description:
    "AI & Machine Learning Solutions, Cloud & Web Deployment, and Custom Web Development from Anand Info Media Solutions.",
};

const services = [
  {
    badge: "AI Solutions",
    title: "AI & Machine Learning Solutions",
    desc: "Custom AI chatbots, predictive analytics, computer vision, and workflow automation tailored to your business.",
    details: [
      "Custom LLM integration (OpenAI, Anthropic, open-source)",
      "RAG pipelines for document intelligence",
      "Predictive analytics and forecasting models",
      "Computer vision and OCR automation",
      "AI workflow automation with LangChain/LangGraph",
      "Model fine-tuning and evaluation frameworks",
    ],
    color: "cyan",
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    badge: "Cloud & DevOps",
    title: "Cloud & Web Deployment",
    desc: "Zero-downtime CI/CD pipelines, AWS/GCP server management, Docker containerization, and high-speed web hosting.",
    details: [
      "AWS/GCP infrastructure design and management",
      "Kubernetes and Docker container orchestration",
      "CI/CD pipelines (GitHub Actions, GitLab CI)",
      "Zero-downtime Blue-Green and Canary deployments",
      "SSL, CDN, and global load balancing",
      "Database hosting, backups, and disaster recovery",
    ],
    color: "indigo",
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    badge: "Web Development",
    title: "Custom Web Development",
    desc: "Full-stack enterprise web applications, SaaS platforms, and dynamic portals built for performance and security.",
    details: [
      "Full-stack Next.js and React applications",
      "RESTful and GraphQL API design",
      "Prisma/PostgreSQL database architecture",
      "Authentication, RBAC, and payment integrations",
      "Performance optimization (Core Web Vitals)",
      "Security hardening (OWASP Top 10 compliance)",
    ],
    color: "cyan",
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
  },
];

const caseStudies = [
  {
    badge: "Web Deployment",
    client: "ShopKart Retail",
    title: "AutoScale E-Commerce Cloud",
    desc: "Migrated a high-traffic retail platform to a load-balanced Kubernetes cluster with 99.99% uptime.",
    metric: "99.99%",
    metricLabel: "Uptime SLA achieved",
    color: "cyan",
    details: "Handled 10,000+ concurrent users across peak sale seasons with zero downtime using blue-green deployments and horizontal pod autoscaling.",
  },
  {
    badge: "AI Solution",
    client: "FinCorp India",
    title: "FinBot AI Assistant",
    desc: "Deployed an NLP-driven customer support assistant reducing ticket resolution time by 65%.",
    metric: "65%",
    metricLabel: "Faster ticket resolution",
    color: "indigo",
    details: "Built on a RAG pipeline with a fine-tuned classification model, handling 50,000+ monthly support interactions with 94% accuracy.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="wrap relative">
          <div className="badge badge-cyan mb-5">Our Services</div>
          <h1 className="text-white max-w-3xl mb-5">
            End-to-end web deployment &{" "}
            <span className="text-gradient">artificial intelligence engineering</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl">
            From greenfield AI integrations to production cloud infrastructure.
            We build systems that scale.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="section-pad bg-[#080E1A]">
        <div className="wrap">
          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <div key={s.title} className="card p-7">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                  s.color === "cyan" ? "bg-cyan-500/10 text-cyan-400" : "bg-indigo-500/10 text-indigo-400"
                }`}>
                  {s.icon}
                </div>
                <span className={`badge mb-3 ${s.color === "cyan" ? "badge-cyan" : "badge-indigo"}`}>{s.badge}</span>
                <h2 className="text-white font-bold mb-3 text-xl leading-snug">{s.title}</h2>
                <p className="text-slate-400 mb-5 text-sm">{s.desc}</p>
                <ul className="space-y-2 mb-7">
                  {s.details.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm text-slate-400">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2.5" className="mt-0.5 shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                      {d}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn btn-secondary w-full justify-center btn-sm">
                  Enquire Now →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="section-pad" id="projects">
        <div className="wrap">
          <div className="text-center mb-12">
            <div className="badge badge-indigo mb-4">Successful Deployments</div>
            <h2 className="text-white">Our AI & web projects</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((cs) => (
              <div key={cs.title} className="card p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className={`badge mb-2 ${cs.color === "cyan" ? "badge-cyan" : "badge-indigo"}`}>{cs.badge}</span>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">{cs.client}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${cs.color === "cyan" ? "text-cyan-400" : "text-indigo-400"}`}>{cs.metric}</div>
                    <div className="text-xs text-slate-500">{cs.metricLabel}</div>
                  </div>
                </div>
                <h3 className="text-white mb-3">{cs.title}</h3>
                <p className="text-slate-400 text-sm mb-4">{cs.desc}</p>
                <p className="text-slate-500 text-xs leading-relaxed">{cs.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section-pad bg-mesh relative">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="wrap relative text-center">
          <h2 className="text-white mb-4">Start your project</h2>
          <p className="text-slate-400 max-w-lg mx-auto mb-8">
            Tell us what you&apos;re building. We&apos;ll scope it and get back within 24 hours.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn btn-primary btn-lg">Submit inquiry</Link>
            <a href="tel:9034524029" className="btn btn-secondary btn-lg">Call +91 9034524029</a>
          </div>
        </div>
      </section>
    </>
  );
}
