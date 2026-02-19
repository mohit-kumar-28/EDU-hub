"use client";

import Link from "next/link";
import { useAuth } from "../context/AuthContext";

const quickLinks = [
  { href: "/subjects", label: "Subjects", description: "Semester-wise CSE subjects" },
  { href: "/dsa", label: "DSA Practice", description: "Topic-wise coding problems" },
  { href: "/workspace?tab=chat", label: "Chatbot Assistant", description: "Ask doubts and get hints" },
  { href: "/workspace?tab=youtube", label: "YouTube Learning", description: "Curated video playlists" },
];

export default function HomePage() {
  const { user, logout } = useAuth();
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10">
        <header className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              CSE Hub
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-300 sm:text-base">
              Centralized learning platform for B.Tech Computer Science students:
              subjects, DSA, AI assistant, and curated video resources in one place.
            </p>
          </div>
          <div className="flex gap-3">
            {user ? (
              <>
                <span className="text-xs text-slate-300">
                  Hi, <span className="font-semibold">{user.name}</span>
                </span>
                <button
                  onClick={logout}
                  className="rounded-full border border-slate-600 px-4 py-2 text-sm font-medium hover:border-slate-300"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="rounded-full border border-slate-600 px-4 py-2 text-sm font-medium hover:border-slate-300"
                >
                  Log in
                </Link>
                <Link
                  href="/auth/signup"
                  className="rounded-full bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 shadow-lg shadow-sky-500/40 hover:bg-sky-400"
                >
                  Get started
                </Link>
              </>
            )}
          </div>
        </header>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/60 p-5 shadow-xl shadow-slate-950/50 backdrop-blur">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-medium">Search the CSE universe</h2>
              <p className="text-xs text-slate-300 sm:text-sm">
                Find subjects, topics, DSA problems, and video resources.
              </p>
            </div>
            <div className="w-full sm:max-w-md">
              <input
                type="search"
                placeholder="Search subjects, topics, or DSA problems..."
                className="w-full rounded-full border border-slate-700 bg-slate-900/90 px-4 py-2 text-sm outline-none ring-sky-500/50 focus:border-sky-500 focus:ring-2"
              />
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {quickLinks.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm shadow-lg shadow-slate-950/40 transition hover:-translate-y-1 hover:border-sky-500/70 hover:bg-slate-900/90"
            >
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-base font-semibold text-slate-50">
                  {card.label}
                </h3>
                <span className="text-[10px] uppercase tracking-wide text-sky-400 group-hover:text-sky-300">
                  Open
                </span>
              </div>
              <p className="text-xs text-slate-300">{card.description}</p>
            </Link>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 lg:col-span-2">
            <h2 className="mb-2 text-sm font-semibold text-slate-100">
              Announcements
            </h2>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="rounded-xl border border-slate-800 bg-slate-900/80 p-3">
                <p className="font-medium text-slate-100">
                  Daily DSA challenge launches soon
                </p>
                <p className="mt-1">
                  Warm up with topic-wise problems. Progress tracking and streaks
                  will appear on your dashboard.
                </p>
              </li>
              <li className="rounded-xl border border-slate-800 bg-slate-900/80 p-3">
                <p className="font-medium text-slate-100">
                  New OS and CN resources
                </p>
                <p className="mt-1">
                  Fresh handwritten notes, important questions, and previous year
                  papers added for Operating Systems and Computer Networks.
                </p>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <h2 className="mb-2 text-sm font-semibold text-slate-100">
                Quick access
              </h2>
              <ul className="space-y-1 text-xs text-slate-300">
                <li>
                  • Explore the{" "}
                  <Link href="/workspace" className="text-sky-400 underline">
                    dynamic workspace
                  </Link>{" "}
                  to switch between DSA, Chatbot and YouTube.
                </li>
                <li>
                  • Bookmark problems and notes you want to revisit quickly.
                </li>
                <li>
                  • Use the chatbot for hints instead of full solutions to learn
                  more effectively.
                </li>
              </ul>
            </div>

            <footer className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-[11px] text-slate-400">
              <p>CSE Hub · All-in-one academic & coding companion.</p>
              <p className="mt-1">
                Built for B.Tech Computer Science students: learn subjects,
                practice DSA, and use AI assistance from a single platform.
              </p>
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}

