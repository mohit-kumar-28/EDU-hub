"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "../../lib/api";

type Problem = {
  _id: string;
  title: string;
  slug: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
};

const topics = [
  "Arrays",
  "Strings",
  "Linked List",
  "Stack & Queue",
  "Trees",
  "Graphs",
  "Dynamic Programming",
] as const;

const difficulties = ["Easy", "Medium", "Hard"] as const;

export default function DsaPage() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [topic, setTopic] = useState<string | undefined>();
  const [difficulty, setDifficulty] = useState<string | undefined>();

  useEffect(() => {
    apiRequest<{ problems: Problem[] }>("/dsa/problems")
      .then((res) => setProblems(res.problems))
      .finally(() => setLoading(false));
  }, []);

  const filtered = problems.filter((p) => {
    return (!topic || p.topic === topic) && (!difficulty || p.difficulty === difficulty);
  });

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-50">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            DSA practice hub
          </h1>
          <p className="text-xs text-slate-300 sm:text-sm">
            Practice topic-wise DSA problems with a built-in code editor and mock
            judge. Use this alongside your subjects and chatbot for concept
            clarity.
          </p>
        </header>

        <section className="flex flex-wrap gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-slate-300">Topic:</span>
            <button
              onClick={() => setTopic(undefined)}
              className={`rounded-full px-3 py-1 ${
                !topic
                  ? "bg-sky-500 text-slate-950"
                  : "bg-slate-800 text-slate-200"
              }`}
            >
              All
            </button>
            {topics.map((t) => (
              <button
                key={t}
                onClick={() => setTopic(t)}
                className={`rounded-full px-3 py-1 ${
                  topic === t
                    ? "bg-sky-500 text-slate-950"
                    : "bg-slate-800 text-slate-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-slate-300">Difficulty:</span>
            <button
              onClick={() => setDifficulty(undefined)}
              className={`rounded-full px-3 py-1 ${
                !difficulty
                  ? "bg-emerald-500 text-slate-950"
                  : "bg-slate-800 text-slate-200"
              }`}
            >
              All
            </button>
            {difficulties.map((d) => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={`rounded-full px-3 py-1 ${
                  difficulty === d
                    ? "bg-emerald-500 text-slate-950"
                    : "bg-slate-800 text-slate-200"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </section>

        {loading ? (
          <p className="text-sm text-slate-300">Loading problems...</p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-slate-300">
            No problems found. Admins can add curated problems from the admin
            panel.
          </p>
        ) : (
          <section className="space-y-3">
            {filtered.map((p) => (
              <Link
                key={p._id}
                href={`/dsa/${p.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-sm shadow-lg shadow-slate-950/40 transition hover:-translate-y-1 hover:border-sky-500/80 hover:bg-slate-900"
              >
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    {p.topic}
                  </p>
                  <h2 className="mt-1 text-base font-semibold text-slate-50">
                    {p.title}
                  </h2>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] ${
                    p.difficulty === "Easy"
                      ? "bg-emerald-500/20 text-emerald-300"
                      : p.difficulty === "Medium"
                      ? "bg-amber-500/20 text-amber-300"
                      : "bg-rose-500/20 text-rose-300"
                  }`}
                >
                  {p.difficulty}
                </span>
              </Link>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}

