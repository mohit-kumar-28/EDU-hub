"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ChatWindow } from "../../components/chat/ChatWindow";
import { VideoGrid } from "../../components/youtube/VideoGrid";

type Tab = "dsa" | "chat" | "youtube";

export default function WorkspacePage() {
  const search = useSearchParams();
  const initial = (search.get("tab") as Tab | null) || "dsa";
  const active = initial;

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-4">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Dynamic workspace
            </h1>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              Switch between DSA practice, chatbot assistant, and YouTube
              learning without leaving this screen.
            </p>
          </div>
        </header>

        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-1 text-xs">
          {[
            { id: "dsa", label: "DSA Practice" },
            { id: "chat", label: "Chatbot" },
            { id: "youtube", label: "YouTube learning" },
          ].map((tab) => (
            <Link
              key={tab.id}
              href={`/workspace?tab=${tab.id}`}
              className={`rounded-xl px-3 py-1.5 ${
                active === tab.id
                  ? "bg-sky-500 text-slate-950"
                  : "bg-transparent text-slate-200 hover:bg-slate-800"
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>

        <section className="min-h-[380px]">
          {active === "dsa" && (
            <iframe
              src="/dsa"
              className="h-[70vh] w-full rounded-2xl border border-slate-800 bg-slate-950"
              title="DSA workspace"
            />
          )}
          {active === "chat" && <ChatWindow />}
          {active === "youtube" && <VideoGrid />}
        </section>
      </div>
    </main>
  );
}

