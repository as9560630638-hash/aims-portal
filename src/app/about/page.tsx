import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us — Anand Info Media Solutions Pvt Ltd",
  description:
    "Founded to democratize enterprise-grade AI and web deployment. AIMS helps startups and enterprises scale with modern full-stack engineering and predictive AI.",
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
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
    title: "99.9% Uptime Cloud Deployment",
    desc: "Zero-downtime CI/CD pipelines, Kubernetes orchestration, and global CDN delivery.",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    title: "Scalable Full-Stack Architecture",
    desc: "Next.js, TypeScript, Prisma, PostgreSQL — production systems designed for growth.",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
    title: "24/7 Dedicated Technical Support",
    desc: "Direct engineering desk access — real engineers, not scripts.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="wrap relative">
          <div className="badge badge-cyan mb-5">About AIMS</div>
          <h1 className="text-white max-w-3xl mb-5">
            Innovating the digital landscape with{" "}
            <span className="text-gradient">AI & cloud excellence</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl">
            About Anand Info Media Solutions Pvt Ltd — Innovating the Digital
            Landscape with AI & Cloud Excellence.
          </p>
        </div>
      </section>

      {/* Who we are */}
      <section className="section-pad bg-[#080E1A]">
        <div className="wrap">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-white mb-6">Who we are</h2>
              <p className="text-slate-300 leading-relaxed mb-5">
                Founded with a vision to democratize enterprise-grade AI and seamless
                web deployment, Anand Info Media Solutions Pvt Ltd has helped startups
                and established enterprises scale securely. Our core strength lies in
                combining modern full-stack engineering with predictive AI models.
              </p>
              <p className="text-slate-400 leading-relaxed mb-8">
                Today, we run two parallel operations: our enterprise engineering
                practice (delivering AI integrations, cloud deployments, and full-stack
                products to clients) and our internship academy — where we train the
                next generation of production engineers using the same systems we build
                in production.
              </p>
              <div className="p-5 bg-cyan-500/5 border border-cyan-500/15 rounded-xl">
                <p className="text-cyan-300 text-sm leading-relaxed">
                  <strong>Engineering desk:</strong> Need a custom AI or Cloud consultation?
                  Call us directly at{" "}
                  <a href="tel:9034524029" className="font-mono font-semibold text-cyan-400 hover:text-cyan-300">
                    +91 9034524029
                  </a>
                </p>
              </div>
            </div>
            <div className="relative h-72 lg:h-auto rounded-xl overflow-hidden">
              <Image
                src="/assets/img/mentorship-studio.webp"
                alt="AIMS engineering team"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080E1A]/60 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section-pad">
        <div className="wrap">
          <div className="text-center mb-12">
            <h2 className="text-white">Why choose AIMS</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p) => (
              <div key={p.title} className="card p-6 text-center">
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto mb-4">
                  {p.icon}
                </div>
                <h3 className="text-white font-semibold mb-2 text-sm">{p.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad bg-mesh relative">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="wrap relative text-center">
          <h2 className="text-white mb-4">Work with us or learn from us</h2>
          <p className="text-slate-400 max-w-lg mx-auto mb-8">
            Whether you need enterprise AI solutions or want to build your engineering
            career with us — we&apos;re available.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn btn-primary">Get in touch</Link>
            <Link href="/internships" className="btn btn-secondary">View internships</Link>
          </div>
        </div>
      </section>
    </>
  );
}
