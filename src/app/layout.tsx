import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "AIMS Portal — Engineering Studio & Internship Academy",
    template: "%s | AIMS Portal",
  },
  description:
    "Anand Info Media Solutions — India's engineering-led internship academy. Build real-world Web Dev and AI/ML systems with production engineers. Earn verified certificates.",
  keywords: [
    "internship",
    "web development internship",
    "AI ML internship",
    "Next.js internship",
    "engineering internship India",
    "AIMS Portal",
    "Anand Info Media Solutions",
  ],
  authors: [{ name: "Anand Info Media Solutions Pvt Ltd" }],
  openGraph: {
    type: "website",
    siteName: "AIMS Portal",
    title: "AIMS Portal — Engineering Studio & Internship Academy",
    description:
      "Build real-world Web Dev and AI/ML systems with production engineers. Verified certificates. INR pricing.",
    images: [
      {
        url: "/assets/img/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "AIMS Portal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AIMS Portal — Engineering Studio & Internship Academy",
    description: "Build real-world engineering skills with production engineers.",
    images: ["/assets/img/og-banner.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="page-type" content="software" />
        <meta name="site-kind" content="software" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 btn btn-primary z-[9999]">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
