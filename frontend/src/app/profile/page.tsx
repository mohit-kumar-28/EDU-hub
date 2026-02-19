"use client";

import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../lib/api";

type TopicStat = { _id: string; count: number };

export default function ProfilePage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<TopicStat[]>([]);

  useEffect(() => {
    apiRequest<{ stats: TopicStat[] }>("/progress/stats/dsa")
      .then((res) => setStats(res.stats))
      .catch(() => setStats([]));
  }, []);

  if (!user) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-50">
        <p className="text-sm text-slate-300">
          Log in to view your progress and bookmarks.
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-50">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight">
            {user.name}&apos;s dashboard
          </h1>
          <p className="mt-1 text-xs text-slate-300 sm:text-sm">
            Track your DSA progress and revisit bookmarked items.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm">
          <h2 className="mb-3 text-sm font-semibold text-slate-100">
            DSA topic progress
          </h2>
          {stats.length === 0 ? (
            <p className="text-xs text-slate-300">
              Solve problems to see your topic-wise progress here.
            </p>
          ) : (
            <ul className="space-y-2 text-xs text-slate-200">
              {stats.map((s) => (
                <li key={s._id} className="flex items-center justify-between">
                  <span>{s._id}</span>
                  <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px]">
                    {s.count} accepted
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

