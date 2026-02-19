"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { apiRequest } from "../../../lib/api";
import { useAuth } from "../../../context/AuthContext";

type Problem = {
  title: string;
  slug: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  statement: string;
  examples?: string;
  constraints?: string;
  editorial?: string;
  starterCode?: {
    cpp?: string;
    java?: string;
    python?: string;
  };
};

export default function ProblemPage() {
  const params = useParams<{ slug: string }>();
  const [problem, setProblem] = useState<Problem | null>(null);
  const [language, setLanguage] = useState<"cpp" | "java" | "python">("cpp");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [verdict, setVerdict] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    if (!params?.slug) return;
    apiRequest<{ problem: Problem }>(`/dsa/problems/${params.slug}`)
      .then((res) => {
        setProblem(res.problem);
        const starter = res.problem.starterCode;
        if (starter?.cpp) setCode(starter.cpp);
      })
      .finally(() => setLoading(false));
  }, [params?.slug]);

  async function handleSubmit() {
    if (!problem) return;
    if (!user) {
      setVerdict("Please log in to submit.");
      setExplanation(null);
      return;
    }
    setSubmitting(true);
    setVerdict(null);
    setExplanation(null);
    try {
      const res = await apiRequest<{
        verdict: string;
        explanation: string;
      }>("/dsa/submit", {
        method: "POST",
        body: JSON.stringify({
          problemSlug: problem.slug,
          language,
          code,
        }),
      });
      setVerdict(res.verdict);
      setExplanation(res.explanation);
    } catch (err: any) {
      setVerdict("Submission failed");
      setExplanation(err.message || "An error occurred.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-50">
        <p className="text-sm text-slate-300">Loading problem...</p>
      </main>
    );
  }

  if (!problem) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-50">
        <p className="text-sm text-slate-300">Problem not found.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 lg:flex-row">
        <section className="flex-1 space-y-4">
          <Link
            href="/dsa"
            className="text-xs text-slate-300 underline underline-offset-4"
          >
            ← Back to all problems
          </Link>

          <header>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              {problem.topic}
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">
              {problem.title}
            </h1>
            <span
              className={`mt-2 inline-block rounded-full px-3 py-1 text-[11px] ${
                problem.difficulty === "Easy"
                  ? "bg-emerald-500/20 text-emerald-300"
                  : problem.difficulty === "Medium"
                  ? "bg-amber-500/20 text-amber-300"
                  : "bg-rose-500/20 text-rose-300"
              }`}
            >
              {problem.difficulty}
            </span>
          </header>

          <article className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-sm text-slate-100">
            <p className="whitespace-pre-wrap">{problem.statement}</p>
            {problem.examples && (
              <div className="rounded-xl bg-slate-950/60 p-3 text-xs text-slate-200">
                <h2 className="mb-1 font-semibold text-slate-100">Examples</h2>
                <pre className="whitespace-pre-wrap">{problem.examples}</pre>
              </div>
            )}
            {problem.constraints && (
              <div className="rounded-xl bg-slate-950/60 p-3 text-xs text-slate-200">
                <h2 className="mb-1 font-semibold text-slate-100">
                  Constraints
                </h2>
                <pre className="whitespace-pre-wrap">{problem.constraints}</pre>
              </div>
            )}
          </article>
        </section>

        <section className="mt-4 flex-1 space-y-3 lg:mt-0">
          <div className="flex items-center justify-between gap-3">
            <div className="flex gap-2 text-xs">
              {(["cpp", "java", "python"] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    setLanguage(lang);
                    const starter = problem.starterCode;
                    const codeForLang =
                      lang === "cpp"
                        ? starter?.cpp
                        : lang === "java"
                        ? starter?.java
                        : starter?.python;
                    if (codeForLang) setCode(codeForLang);
                  }}
                  className={`rounded-full px-3 py-1 ${
                    language === lang
                      ? "bg-sky-500 text-slate-950"
                      : "bg-slate-800 text-slate-200"
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-medium text-slate-950 shadow-lg shadow-emerald-500/40 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "Running..." : "Run & Submit"}
            </button>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="h-72 w-full rounded-2xl border border-slate-800 bg-slate-950/90 p-3 font-mono text-xs text-slate-100 outline-none ring-sky-500/60 focus:border-sky-500 focus:ring-2"
            spellCheck={false}
          />

          {verdict && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3 text-xs">
              <p className="font-semibold text-slate-100">Verdict: {verdict}</p>
              {explanation && (
                <p className="mt-1 text-slate-300 whitespace-pre-wrap">
                  {explanation}
                </p>
              )}
            </div>
          )}

          {problem.editorial && (
            <details className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3 text-xs text-slate-200">
              <summary className="cursor-pointer font-semibold text-slate-100">
                View solution explanation
              </summary>
              <pre className="mt-2 whitespace-pre-wrap">
                {problem.editorial}
              </pre>
            </details>
          )}
        </section>
      </div>
    </main>
  );
}

