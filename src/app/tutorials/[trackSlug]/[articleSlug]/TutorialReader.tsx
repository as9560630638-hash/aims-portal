"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";

interface Props {
  tutorialId: string;
  content: string;
  isPreview: boolean;
  prev: { trackSlug: string; articleSlug: string; title: string } | null;
  next: { trackSlug: string; articleSlug: string; title: string } | null;
}

export default function TutorialReader({ tutorialId, content, isPreview, prev, next }: Props) {
  const [isCompleted, setIsCompleted] = useState(false);
  const [marking, setMarking] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Load completion status
  useEffect(() => {
    fetch(`/api/tutorials/progress?tutorialId=${tutorialId}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.completed?.includes(tutorialId)) setIsCompleted(true);
      })
      .catch(() => {});
  }, [tutorialId]);

  async function markComplete() {
    setMarking(true);
    try {
      const res = await fetch("/api/tutorials/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tutorialId }),
      });
      if (res.ok) setIsCompleted(true);
    } finally {
      setMarking(false);
    }
  }

  function copyCode(code: string, id: string) {
    navigator.clipboard.writeText(code).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  }

  if (!isPreview) {
    return (
      <div className="card p-10 text-center">
        <div className="w-14 h-14 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto mb-4">
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
          </svg>
        </div>
        <h3 className="text-white font-semibold mb-2">Enrolled students only</h3>
        <p className="text-slate-400 text-sm mb-6">
          This article is part of the full curriculum. Enroll in an internship track to access it.
        </p>
        <div className="flex gap-3 justify-center">
          <Link href="/internships" className="btn btn-primary">View tracks & enroll</Link>
          <Link href="/login" className="btn btn-secondary">Sign in</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Article content */}
      <div
        ref={contentRef}
        className="prose-tutorial"
      >
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
          components={{
            h1: ({ children }) => (
              <h1 className="text-2xl font-bold text-white mt-8 mb-4 leading-tight">{children}</h1>
            ),
            h2: ({ children }) => (
              <h2 className="text-xl font-bold text-white mt-8 mb-3 leading-tight border-b border-white/[0.07] pb-2">{children}</h2>
            ),
            h3: ({ children }) => (
              <h3 className="text-lg font-semibold text-white mt-6 mb-2">{children}</h3>
            ),
            p: ({ children }) => (
              <p className="text-slate-300 leading-relaxed mb-4">{children}</p>
            ),
            ul: ({ children }) => (
              <ul className="mb-4 space-y-1.5">{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className="mb-4 space-y-1.5 list-decimal list-inside">{children}</ol>
            ),
            li: ({ children }) => (
              <li className="text-slate-300 text-sm flex items-start gap-2">
                <span className="text-cyan-500 mt-1 shrink-0">›</span>
                <span>{children}</span>
              </li>
            ),
            blockquote: ({ children }) => (
              <blockquote className="callout callout-tip my-5">
                <div className="text-sm font-semibold mb-1 flex items-center gap-1.5">
                  <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
                  Note
                </div>
                <div className="text-sm">{children}</div>
              </blockquote>
            ),
            table: ({ children }) => (
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm">
                  {children}
                </table>
              </div>
            ),
            thead: ({ children }) => (
              <thead className="border-b border-white/[0.1]">{children}</thead>
            ),
            th: ({ children }) => (
              <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider pb-2 pr-4">{children}</th>
            ),
            td: ({ children }) => (
              <td className="text-slate-300 py-2 pr-4 text-sm border-b border-white/[0.05]">{children}</td>
            ),
            pre: ({ children, ...props }) => {
              const codeEl = (children as React.ReactElement<{ children?: string }>)?.props;
              const codeText = codeEl?.children ?? "";
              const id = Math.random().toString(36).slice(2);
              return (
                <div className="relative group mb-6">
                  <pre {...props} className="bg-[#050A14] border border-white/[0.08] rounded-lg p-5 overflow-x-auto text-sm leading-relaxed">
                    {children}
                  </pre>
                  <button
                    onClick={() => copyCode(codeText, id)}
                    className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity text-xs flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-white/[0.08] text-slate-400 hover:text-white hover:bg-white/[0.12]"
                    aria-label="Copy code"
                  >
                    {copiedId === id ? (
                      <>
                        <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                        Copied
                      </>
                    ) : (
                      <>
                        <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
                        Copy
                      </>
                    )}
                  </button>
                </div>
              );
            },
            code: ({ children, className }) => {
              if (className) return <code className={className}>{children}</code>;
              return (
                <code className="bg-indigo-500/[0.12] text-indigo-300 px-1.5 py-0.5 rounded text-[0.875em] border border-indigo-500/20 font-mono">
                  {children}
                </code>
              );
            },
            strong: ({ children }) => (
              <strong className="font-semibold text-white">{children}</strong>
            ),
            a: ({ href, children }) => (
              <a href={href} className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2 transition-colors">
                {children}
              </a>
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </div>

      {/* Mark complete */}
      <div className="mt-10 pt-8 border-t border-white/[0.07]">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <button
            onClick={markComplete}
            disabled={isCompleted || marking}
            className={`btn ${isCompleted ? "btn-secondary" : "btn-primary"} flex items-center gap-2`}
          >
            {isCompleted ? (
              <>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                Completed
              </>
            ) : marking ? "Saving..." : (
              <>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                Mark as completed
              </>
            )}
          </button>
        </div>
      </div>

      {/* Prev / Next navigation */}
      <div className="mt-8 grid sm:grid-cols-2 gap-4">
        {prev ? (
          <Link
            href={`/tutorials/${prev.trackSlug}/${prev.articleSlug}`}
            className="card p-4 group"
          >
            <div className="text-xs text-slate-500 mb-1 flex items-center gap-1">
              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
              Previous
            </div>
            <div className="text-sm font-medium text-slate-300 group-hover:text-cyan-400 transition-colors line-clamp-2">
              {prev.title}
            </div>
          </Link>
        ) : <div />}

        {next ? (
          <Link
            href={`/tutorials/${next.trackSlug}/${next.articleSlug}`}
            className="card p-4 group text-right"
          >
            <div className="text-xs text-slate-500 mb-1 flex items-center gap-1 justify-end">
              Next
              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
            <div className="text-sm font-medium text-slate-300 group-hover:text-cyan-400 transition-colors line-clamp-2">
              {next.title}
            </div>
          </Link>
        ) : <div />}
      </div>
    </div>
  );
}
