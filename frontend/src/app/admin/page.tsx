"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "../../lib/api";
import { useAuth } from "../../context/AuthContext";

type Overview = {
  users: number;
  subjects: number;
  problems: number;
  videos: number;
};

export default function AdminPage() {
  const { user } = useAuth();
  const [overview, setOverview] = useState<Overview | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiRequest<Overview>("/admin/overview")
      .then((data) => setOverview(data))
      .catch((err: any) => setError(err.message || "Failed to load overview"));
  }, []);

  if (!user || user.role !== "admin") {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-50">
        <p className="text-sm text-slate-300">
          Admin access only. Log in with an admin account.
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-50">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight">
            Admin dashboard
          </h1>
          <p className="mt-1 text-xs text-slate-300 sm:text-sm">
            Manage subjects, problems, videos, and monitor platform usage.
          </p>
        </header>

        {error && <p className="text-xs text-red-400">{error}</p>}

        {overview ? (
          <section className="grid gap-4 md:grid-cols-4">
            <StatCard label="Users" value={overview.users} />
            <StatCard label="Subjects" value={overview.subjects} />
            <StatCard label="DSA problems" value={overview.problems} />
            <StatCard label="Videos" value={overview.videos} />
          </section>
        ) : (
          <p className="text-sm text-slate-300">Loading overview...</p>
        )}
      </div>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 text-xl font-semibold text-slate-50">{value}</p>
    </div>
  );
}

