"use client";

import { FormEvent, useState } from "react";
import { apiRequest } from "../../lib/api";

type Message = { role: "user" | "assistant"; content: string };

export function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    const userMessage: Message = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    try {
      const res = await apiRequest<{ reply: string }>("/chatbot/chat", {
        method: "POST",
        body: JSON.stringify({
          message: userMessage.content,
        }),
      });
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: res.reply },
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: err.message || "Chatbot request failed.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/80 p-3 text-sm">
      <div className="mb-2 flex items-center justify-between text-xs text-slate-300">
        <span>Chatbot assistant</span>
        <span className="text-[10px] text-slate-400">
          Ask about subjects, DSA, concepts
        </span>
      </div>
      <div className="flex-1 space-y-2 overflow-y-auto rounded-xl bg-slate-950/60 p-3">
        {messages.length === 0 ? (
          <p className="text-xs text-slate-400">
            Start by asking a question about Data Structures, OS, DBMS, CN, or
            any DSA problem you are solving.
          </p>
        ) : (
          messages.map((m, idx) => (
            <div
              key={idx}
              className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs ${
                m.role === "user"
                  ? "ml-auto bg-sky-500 text-slate-950"
                  : "mr-auto bg-slate-800 text-slate-100"
              }`}
            >
              {m.content}
            </div>
          ))
        )}
      </div>
      <form onSubmit={handleSubmit} className="mt-2 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question or request a DSA hint..."
          className="flex-1 rounded-full border border-slate-700 bg-slate-950/80 px-3 py-2 text-xs text-slate-50 outline-none ring-sky-500/60 focus:border-sky-500 focus:ring-2"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-sky-500 px-3 py-1.5 text-xs font-medium text-slate-950 shadow shadow-sky-500/40 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
}

