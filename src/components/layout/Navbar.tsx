"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Internships", href: "/internships" },
  { label: "Tutorials", href: "/tutorials" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => setUser(data))
      .catch(() => {});
  }, [pathname]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/");
    router.refresh();
  }

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(255,255,255,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1.5px solid rgba(0,0,0,0.07)" : "none",
        boxShadow: scrolled ? "0 2px 12px rgba(0,0,0,0.06)" : "none",
      }}
    >
      <div className="wrap">
        <nav className="flex items-center justify-between" style={{ height: "64px" }} aria-label="Main navigation">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="relative w-9 h-9">
              <Image
                src="/assets/img/aims-logo-transparent.png"
                alt="AIMS"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="leading-none">
              <span className="font-black text-[0.9375rem] tracking-tight" style={{ color: "var(--ink)" }}>AIMS</span>
              <span className="hidden sm:block text-[0.6875rem] font-medium -mt-0.5" style={{ color: "var(--ink-muted)" }}>
                Engineering Studio
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="px-3.5 py-2 rounded-full text-[0.9rem] font-semibold transition-all duration-150"
                  style={{
                    color: isActive(link.href) ? "var(--ink)" : "var(--ink-mid)",
                    background: isActive(link.href) ? "var(--yellow)" : "transparent",
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop auth */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Link
                  href={user.role === "ADMIN" ? "/admin" : "/dashboard"}
                  className="text-sm font-semibold transition-colors"
                  style={{ color: "var(--ink-mid)" }}
                >
                  {user.role === "ADMIN" ? "Admin Panel" : "Dashboard"}
                </Link>
                <button onClick={handleLogout} className="btn btn-secondary btn-sm">
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-sm font-semibold transition-colors" style={{ color: "var(--ink-mid)" }}>
                  Sign in
                </Link>
                <Link href="/internships" className="btn btn-primary btn-sm">
                  Enroll Now
                  <span className="arrow-pill" aria-hidden="true">
                    <svg width="10" height="10" fill="none" stroke="#111" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-full transition-colors"
            style={{ color: "var(--ink)", background: menuOpen ? "var(--surface-section)" : "transparent" }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? (
                <>
                  <line x1="4" y1="4" x2="18" y2="18" />
                  <line x1="18" y1="4" x2="4" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="18" y2="7" />
                  <line x1="4" y1="12" x2="18" y2="12" />
                  <line x1="4" y1="17" x2="18" y2="17" />
                </>
              )}
            </svg>
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden border-t"
          style={{ background: "rgba(255,255,255,0.97)", backdropFilter: "blur(16px)", borderColor: "var(--border)" }}
        >
          <div className="wrap py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-semibold transition-colors"
                style={{
                  color: isActive(link.href) ? "var(--ink)" : "var(--ink-mid)",
                  background: isActive(link.href) ? "var(--yellow)" : "transparent",
                }}
              >
                {link.label}
              </Link>
            ))}
            <hr className="divider my-2" />
            {user ? (
              <>
                <Link
                  href={user.role === "ADMIN" ? "/admin" : "/dashboard"}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-semibold transition-colors"
                  style={{ color: "var(--ink-mid)" }}
                >
                  {user.role === "ADMIN" ? "Admin Panel" : "My Dashboard"}
                </Link>
                <button
                  onClick={() => { handleLogout(); setMenuOpen(false); }}
                  className="px-4 py-3 rounded-xl text-sm font-semibold text-left transition-colors"
                  style={{ color: "var(--ink-mid)" }}
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-semibold transition-colors"
                  style={{ color: "var(--ink-mid)" }}
                >
                  Sign in
                </Link>
                <Link href="/internships" onClick={() => setMenuOpen(false)} className="btn btn-primary w-full justify-center mt-1">
                  Enroll Now
                  <span className="arrow-pill" aria-hidden="true">
                    <svg width="10" height="10" fill="none" stroke="#111" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </span>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
