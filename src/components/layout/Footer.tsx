import Link from "next/link";
import Image from "next/image";

const footerLinks = {
  Internships: [
    { label: "Web Development", href: "/internships/web-dev-pro" },
    { label: "AI & Machine Learning", href: "/internships/aiml-pro" },
    { label: "Pricing & Tiers", href: "/internships#pricing" },
    { label: "Certifications", href: "/certifications" },
  ],
  Resources: [
    { label: "Tutorial Hub", href: "/tutorials" },
    { label: "Web Dev Tutorials", href: "/tutorials/web-development" },
    { label: "AI/ML Tutorials", href: "/tutorials/ai-ml" },
    { label: "Verify Certificate", href: "/verify" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Case Studies", href: "/services#projects" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer style={{ background: "var(--surface-section)", borderTop: "1.5px solid var(--border)" }}>
      <div className="wrap py-14">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b" style={{ borderColor: "var(--border)" }}>
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="relative w-9 h-9">
                <Image
                  src="/assets/img/aims-logo-transparent.png"
                  alt="AIMS"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-black tracking-tight" style={{ color: "var(--ink)" }}>AIMS Portal</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm" style={{ color: "var(--ink-muted)" }}>
              Anand Info Media Solutions Pvt Ltd — Engineering Studio & Internship Academy.
              We build production engineers, not just graduates.
            </p>
            <div className="mt-6 space-y-2">
              <a
                href="tel:9034524029"
                className="flex items-center gap-2 text-sm transition-colors"
                style={{ color: "var(--ink-muted)" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .84h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                </svg>
                +91 9034524029
              </a>
              <a
                href="mailto:info@anandinfomedia.com"
                className="flex items-center gap-2 text-sm transition-colors"
                style={{ color: "var(--ink-muted)" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                info@anandinfomedia.com
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3
                className="text-xs font-bold mb-4"
                style={{ color: "var(--ink)", letterSpacing: "0" }}
              >
                {heading}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
            © 2026 Anand Info Media Solutions Pvt Ltd. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-xs transition-colors" style={{ color: "var(--ink-muted)" }}>
              Admin Login
            </Link>
            <span className="w-1 h-1 rounded-full" style={{ background: "var(--border-raised)" }} />
            <Link href="/verify" className="text-xs transition-colors" style={{ color: "var(--ink-muted)" }}>
              Verify Certificate
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
