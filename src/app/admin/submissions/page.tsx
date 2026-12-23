"use client";

import { useState, useEffect } from "react";

interface Submission {
  id: string;
  status: string;
  score?: number;
  feedback?: string;
  githubUrl: string;
  demoUrl: string;
  submittedAt: string;
  user: { name: string; email: string; college: string | null };
  requirement: { title: string; program: { title: string; trackName: string } };
}

const statusColor: Record<string, string> = {
  SUBMITTED: "badge-indigo",
  CHANGES_REQUESTED: "badge-amber",
  APPROVED: "badge-green",
};

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [selected, setSelected] = useState<Submission | null>(null);
  const [form, setForm] = useState({ status: "", score: "", feedback: "" });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/admin/submissions")
      .then((r) => r.json())
      .then((data) => Array.isArray(data) ? setSubmissions(data) : {})
      .catch(() => {});
  }, []);

  async function handleReview() {
    if (!selected || !form.status) return;
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch(`/api/admin/submissions/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: form.status,
          score: form.score ? parseInt(form.score) : undefined,
          feedback: form.feedback || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) { setMsg(data.error); return; }
      setSubmissions((prev) =>
        prev.map((s) => s.id === selected.id ? { ...s, ...data } : s)
      );
      setMsg("Review saved!");
      setSelected(null);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="pt-20 pb-16 min-h-screen bg-[#080E1A]">
      <div className="wrap py-8">
        <h1 className="text-white text-2xl font-bold mb-8">Project Submissions</h1>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* List */}
          <div className="lg:col-span-2 space-y-3">
            {submissions.length === 0 ? (
              <div className="card p-6 text-center text-slate-500 text-sm">No submissions yet</div>
            ) : (
              submissions.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setSelected(s); setForm({ status: s.status, score: s.score?.toString() ?? "", feedback: s.feedback ?? "" }); setMsg(""); }}
                  className={`card p-4 w-full text-left ${selected?.id === s.id ? "border-cyan-500/40" : ""}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="text-white text-sm font-medium">{s.user.name}</div>
                      <div className="text-xs text-slate-500">{s.requirement.program.trackName}</div>
                    </div>
                    <span className={`badge text-xs ${statusColor[s.status] ?? "badge-cyan"}`}>{s.status.replace("_", " ")}</span>
                  </div>
                  <p className="text-xs text-slate-400">{s.requirement.title}</p>
                </button>
              ))
            )}
          </div>

          {/* Review panel */}
          <div className="lg:col-span-3">
            {!selected ? (
              <div className="card p-10 text-center text-slate-500 text-sm">
                Select a submission to review
              </div>
            ) : (
              <div className="card card-elevated p-7 space-y-5">
                <div>
                  <h2 className="text-white font-bold">{selected.requirement.title}</h2>
                  <p className="text-sm text-slate-400">
                    {selected.user.name} · {selected.user.email}
                    {selected.user.college ? ` · ${selected.user.college}` : ""}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Submitted {new Date(selected.submittedAt).toLocaleDateString("en-IN")}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a href={selected.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm flex items-center gap-1.5">
                    <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                    GitHub
                  </a>
                  <a href={selected.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm flex items-center gap-1.5">
                    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    Live Demo
                  </a>
                </div>

                <div>
                  <label className="label">Decision *</label>
                  <div className="flex gap-3">
                    {["APPROVED", "CHANGES_REQUESTED"].map((s) => (
                      <button
                        key={s}
                        onClick={() => setForm((f) => ({ ...f, status: s }))}
                        className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                          form.status === s
                            ? s === "APPROVED"
                              ? "bg-green-500/15 border-green-500/40 text-green-400"
                              : "bg-amber-500/15 border-amber-500/40 text-amber-400"
                            : "border-white/[0.08] text-slate-500 hover:text-white hover:border-white/20"
                        }`}
                      >
                        {s === "APPROVED" ? "✓ Approve" : "↩ Request Changes"}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="label">Score (0–100)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    className="input w-32"
                    placeholder="85"
                    value={form.score}
                    onChange={(e) => setForm((f) => ({ ...f, score: e.target.value }))}
                  />
                </div>

                <div>
                  <label className="label">Mentor Feedback</label>
                  <textarea
                    className="input h-28 resize-none"
                    placeholder="Great work on the authentication flow. Consider adding rate limiting to your login endpoint..."
                    value={form.feedback}
                    onChange={(e) => setForm((f) => ({ ...f, feedback: e.target.value }))}
                  />
                </div>

                {msg && (
                  <p className={msg.includes("saved") ? "text-green-400 text-sm" : "form-error"}>
                    {msg}
                  </p>
                )}

                <button onClick={handleReview} disabled={saving || !form.status} className="btn btn-primary w-full justify-center">
                  {saving ? "Saving..." : "Save review"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
