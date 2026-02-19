"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { apiRequest } from "../../../lib/api";

type Subject = {
  _id: string;
  title: string;
  code: string;
  semester: number;
  overview?: string;
};

type Resource = {
  _id: string;
  type: "note" | "question" | "paper" | "link";
  title: string;
  description?: string;
  fileUrl?: string;
  linkUrl?: string;
};

export default function SubjectDetailPage() {
  const params = useParams<{ id: string }>();
  const [subject, setSubject] = useState<Subject | null>(null);
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "notes" | "questions" | "papers" | "links"
  >("overview");

  useEffect(() => {
    if (!params?.id) return;
    apiRequest<{ subject: Subject; resources: Resource[] }>(
      `/subjects/${params.id}`
    )
      .then((res) => {
        setSubject(res.subject);
        setResources(res.resources);
      })
      .finally(() => setLoading(false));
  }, [params?.id]);

  const notes = resources.filter((r) => r.type === "note");
  const questions = resources.filter((r) => r.type === "question");
  const papers = resources.filter((r) => r.type === "paper");
  const links = resources.filter((r) => r.type === "link");

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-50">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <Link
          href="/subjects"
          className="text-xs text-slate-300 underline underline-offset-4"
        >
          ← Back to all subjects
        </Link>

        {loading ? (
          <p className="text-sm text-slate-300">Loading subject...</p>
        ) : !subject ? (
          <p className="text-sm text-slate-300">Subject not found.</p>
        ) : (
          <>
            <header>
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Semester {subject.semester}
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                {subject.title}
              </h1>
              <p className="mt-1 text-xs font-mono text-slate-300">
                {subject.code}
              </p>
            </header>

            <div className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/70 p-1 text-xs">
              {[
                { id: "overview", label: "Overview" },
                { id: "notes", label: "Notes" },
                { id: "questions", label: "Important questions" },
                { id: "papers", label: "Previous year papers" },
                { id: "links", label: "External links" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() =>
                    setActiveTab(tab.id as typeof activeTab)
                  }
                  className={`rounded-xl px-3 py-1.5 transition ${
                    activeTab === tab.id
                      ? "bg-sky-500 text-slate-950"
                      : "bg-transparent text-slate-200 hover:bg-slate-800"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-sm">
              {activeTab === "overview" && (
                <div className="space-y-2 text-slate-200">
                  <p>
                    {subject.overview ||
                      "Overview coming soon. This section will summarize the syllabus, recommended books, and exam pattern."}
                  </p>
                  <ul className="mt-3 list-disc pl-5 text-xs text-slate-300">
                    <li>Check notes and previous year papers before exams.</li>
                    <li>
                      Use DSA practice and chatbot alongside this subject for
                      stronger fundamentals.
                    </li>
                  </ul>
                </div>
              )}

              {activeTab === "notes" && <ResourceList items={notes} empty="No notes uploaded yet." />}
              {activeTab === "questions" && (
                <ResourceList
                  items={questions}
                  empty="No important questions added yet."
                />
              )}
              {activeTab === "papers" && (
                <ResourceList
                  items={papers}
                  empty="No previous year papers uploaded yet."
                />
              )}
              {activeTab === "links" && (
                <ResourceList
                  items={links}
                  empty="No external links added yet."
                />
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}

function ResourceList({ items, empty }: { items: Resource[]; empty: string }) {
  if (items.length === 0) {
    return <p className="text-xs text-slate-300">{empty}</p>;
  }
  return (
    <ul className="space-y-3">
      {items.map((r) => (
        <li
          key={r._id}
          className="rounded-xl border border-slate-800 bg-slate-900/80 p-3"
        >
          <p className="font-medium text-slate-100">{r.title}</p>
          {r.description && (
            <p className="mt-1 text-xs text-slate-300">{r.description}</p>
          )}
          {(r.fileUrl || r.linkUrl) && (
            <a
              href={r.fileUrl || r.linkUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex text-[11px] text-sky-400 underline"
            >
              Open resource
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

