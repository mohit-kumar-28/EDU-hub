"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "../../lib/api";

type Video = {
  _id: string;
  title: string;
  youtubeId: string;
  playlist?: string;
  tags?: string[];
};

export function VideoGrid() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    apiRequest<{ videos: Video[] }>("/media/videos")
      .then((res) => setVideos(res.videos))
      .finally(() => setLoading(false));
  }, []);

  const filtered = videos.filter((v) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      v.title.toLowerCase().includes(q) ||
      (v.tags || []).some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="flex h-full flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-3 text-sm">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xs font-semibold text-slate-100">
          YouTube learning space
        </h2>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search videos..."
          className="w-40 rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1 text-[11px] text-slate-50 outline-none ring-sky-500/60 focus:border-sky-500 focus:ring-2"
        />
      </div>

      {loading ? (
        <p className="text-xs text-slate-300">Loading videos...</p>
      ) : filtered.length === 0 ? (
        <p className="text-xs text-slate-300">
          No videos found. Admins can add curated playlists from the admin
          panel.
        </p>
      ) : (
        <div className="grid flex-1 grid-cols-1 gap-3 md:grid-cols-2">
          {filtered.map((v) => (
            <div
              key={v._id}
              className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950/80"
            >
              <div className="aspect-video">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${v.youtubeId}`}
                  title={v.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-2">
                <p className="line-clamp-2 text-xs font-medium text-slate-100">
                  {v.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

