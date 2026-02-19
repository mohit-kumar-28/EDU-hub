"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "../../lib/api";

type Subject = {
  _id: string;
  title: string;
  code: string;
  semester: number;
  tags?: string[];
};

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    apiRequest<{ subjects: Subject[] }>("/subjects")
      .then((res) => setSubjects(res.subjects))
      .finally(() => setLoading(false));
  }, []);

  const filtered = subjects.filter((s) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      s.title.toLowerCase().includes(q) ||
      s.code.toLowerCase().includes(q) ||
      (s.tags || []).some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-50">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Subjects dashboard
            </h1>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              Explore B.Tech CSE core subjects with notes, important questions,
              previous year papers, and video resources.
            </p>
          </div>
          <input
            type="search"
            placeholder="Search subject or code..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-sm outline-none ring-sky-500/60 focus:border-sky-500 focus:ring-2 sm:max-w-xs"
          />
        </header>

        {loading ? (
          <p className="text-sm text-slate-300">Loading subjects...</p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-slate-300">
            No subjects found. Admins can add subjects from the admin panel.
          </p>
        ) : (
          <section className="grid gap-4 md:grid-cols-2">
            {filtered.map((s) => (
              <Link
                key={s._id}
                href={`/subjects/${s._id}`}
                className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-sm shadow-lg shadow-slate-950/40 transition hover:-translate-y-1 hover:border-sky-500/80 hover:bg-slate-900"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-400">
                      Semester {s.semester}
                    </p>
                    <h2 className="mt-1 text-base font-semibold text-slate-50">
                      {s.title}
                    </h2>
                  </div>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-[11px] font-mono text-slate-200">
                    {s.code}
                  </span>
                </div>
                {s.tags && s.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {s.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}

