"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface ProjectReq {
  id: string;
  title: string;
  description: string;
  rubric: string[];
  program: { title: string; trackName: string };
}

interface Submission {
  id: string;
  requirementId: string;
  githubUrl: string;
  demoUrl: string;
  status: string;
  score?: number;
  feedback?: string;
  submittedAt: string;
  requirement: { title: string; program: { title: string; trackName: string } };
}

const statusColor: Record<string, string> = {
  NOT_STARTED: "badge text-slate-500 bg-white/[0.04] border-white/[0.08]",
  SUBMITTED: "badge badge-indigo",
  CHANGES_REQUESTED: "badge badge-amber",
  APPROVED: "badge badge-green",
};

const statusLabel: Record<string, string> = {
  NOT_STARTED: "Not started",
  SUBMITTED: "Under review",
  CHANGES_REQUESTED: "Changes requested",
  APPROVED: "Approved ✓",
};

export default function ProjectsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [enrolledProjects, setEnrolledProjects] = useState<ProjectReq[]>([]);
  const [submitting, setSubmitting] = useState<string | null>(null);
  const [form, setForm] = useState({ requirementId: "", githubUrl: "", demoUrl: "", notes: "" });
  const [formError, setFormError] = useState("");

  useEffect(() => {
    // Load user's submissions
    fetch("/api/projects")
      .then((r) => r.json())
      .then((data) => Array.isArray(data) ? setSubmissions(data) : {})
      .catch(() => {});

    // Load enrolled program requirements
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then(async (user) => {
        if (!user?.id) return;
        // Load from programs the user is enrolled in
        const res = await fetch("/api/programs");
        const programs = await res.json();
        // We'll display requirements from seeded programs
        const reqRes = await fetch("/api/admin/submissions"); // admin route — won't work for student
        // For student, we query requirements differently via a dedicated endpoint
        // Using a simple approach: query the programs API and display project requirements
        // Projects for student view come from their enrollment's program requirements
      })
      .catch(() => {});
  }, []);

  async function handleSubmit(reqId: string) {
    setFormError("");
    if (!form.githubUrl || !form.demoUrl) {
      setFormError("GitHub URL and Demo URL are required.");
      return;
    }
    setSubmitting(reqId);
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, requirementId: reqId }),
      });
      const data = await res.json();
      if (!res.ok) { setFormError(data.error); return; }
      setSubmissions((prev) => [data, ...prev.filter((s) => s.requirementId !== reqId)]);
      setForm({ requirementId: "", githubUrl: "", demoUrl: "", notes: "" });
    } catch {
      setFormError("Submission failed. Try again.");
    } finally {
      setSubmitting(null);
    }
  }

  return (
    <div className="pt-20 pb-16 min-h-screen bg-[#080E1A]">
      <div className="wrap py-8 max-w-3xl">
        <div className="mb-8">
          <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 mb-4 transition-colors">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            Dashboard
          </Link>
          <h1 className="text-white text-2xl font-bold mb-2">My Projects</h1>
          <p className="text-slate-400 text-sm">
            Submit your GitHub repo and live demo URL for each required project.
            A mentor will review and either approve or request changes.
          </p>
        </div>

        {/* Submissions list */}
        {submissions.length > 0 && (
          <div className="mb-10">
            <h2 className="text-white font-semibold mb-4">Submitted Projects</h2>
            <div className="space-y-4">
              {submissions.map((s) => (
                <div key={s.id} className="card p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-white font-medium">{s.requirement.title}</h3>
                      <p className="text-xs text-slate-500 mt-1">{s.requirement.program.trackName}</p>
                    </div>
                    <span className={statusColor[s.status] ?? "badge"}>
                      {statusLabel[s.status] ?? s.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs mb-3">
                    <a href={s.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors">
                      <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                      GitHub
                    </a>
                    <a href={s.demoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 transition-colors">
                      <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                      Live Demo
                    </a>
                  </div>
                  {s.feedback && (
                    <div className="mt-3 p-3 bg-amber-500/5 border border-amber-500/15 rounded-lg text-xs text-amber-300">
                      <strong>Mentor feedback:</strong> {s.feedback}
                    </div>
                  )}
                  {s.score !== null && s.score !== undefined && (
                    <div className="mt-2 text-xs text-slate-400">
                      Score: <strong className="text-white">{s.score}/100</strong>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Submit new project form */}
        <div className="card card-elevated p-7">
          <h2 className="text-white font-semibold mb-5">Submit a Project</h2>
          <div className="space-y-4">
            <div>
              <label className="label" htmlFor="githubUrl">GitHub Repository URL *</label>
              <input
                id="githubUrl"
                className="input"
                placeholder="https://github.com/username/project"
                value={form.githubUrl}
                onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              />
            </div>
            <div>
              <label className="label" htmlFor="demoUrl">Live Demo URL *</label>
              <input
                id="demoUrl"
                className="input"
                placeholder="https://your-project.vercel.app"
                value={form.demoUrl}
                onChange={(e) => setForm({ ...form, demoUrl: e.target.value })}
              />
            </div>
            <div>
              <label className="label" htmlFor="notes">Implementation Notes</label>
              <textarea
                id="notes"
                className="input h-24 resize-none"
                placeholder="Describe what you built, tech choices, challenges faced..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>

            {formError && <p className="form-error">{formError}</p>}

            <p className="text-xs text-slate-500">
              To submit, you need to be enrolled in a program that has required projects.
              Go to your active enrollment and select which project requirement this is for.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
