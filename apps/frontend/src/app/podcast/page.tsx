'use client';
import React, { useEffect, useMemo, useState } from "react";
import album from "../../assets/podcast-audioimg.png";
import Image from "next/image";
// Podcasts page: integrates with https://adit.com/api/v1/podcasts (paginated)
// Renders a list of podcast episodes with title, summary, date, duration, and an audio player.

const API_URL = "https://adit.com/api/v1/podcasts";

// Localized string helper type
export type LocalizedString = string | { en?: string; [k: string]: unknown } | null | undefined;

export type PodcastItem = {
  id: number | string;
  order_listing?: number;
  image_id?: number | null;
  status?: Record<string, string | number | boolean>;
  title?: LocalizedString;
  slug?: LocalizedString;
  meta_title?: LocalizedString;
  meta_keywords?: LocalizedString;
  meta_description?: LocalizedString;
  page_schema?: string;
  summary?: LocalizedString;
  podcast_url?: string;
  podcast_duration?: string; // e.g., 34:25
  body?: LocalizedString;
  created_at?: string; // ISO strings
  updated_at?: string;
  image?: unknown;
};

export type PodcastsResponse = {
  current_page: number;
  data: PodcastItem[];
  first_page_url?: string;
  from?: number;
  last_page: number;
  last_page_url?: string;
  links?: Array<{ url: string | null; label: string; active: boolean }>;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to?: number;
  total: number;
};

function isObject(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

function getLocalizedString(input: LocalizedString): string | undefined {
  if (input == null) return undefined;
  if (typeof input === "string") return input;
   if (isObject(input)) {
  const en = input.en;
  if (typeof en === "string") return en;
  for (const k of Object.keys(input)) {
    if (typeof input[k] === "string") return input[k];
  }
}
  return undefined;
}

function pickLocalized(...vals: LocalizedString[]): string | undefined {
  for (const v of vals) {
    const s = getLocalizedString(v);
    if (s && s.trim().length > 0) return s;
  }
  return undefined;
}

function stripHtml(html?: string): string {
  if (!html) return "";
  const div = typeof window !== "undefined" ? document.createElement("div") : null;
  if (div) {
    div.innerHTML = html;
    return (div.textContent || div.innerText || "").trim();
  }
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function toTitle(it: PodcastItem): string {
  return pickLocalized(it.title, it.meta_title) || "Untitled";
}

function toSummary(it: PodcastItem): string {
  return stripHtml(pickLocalized(it.summary, it.meta_description));
}

function toDate(it: PodcastItem): Date | null {
  const d = it.created_at || it.updated_at;
  if (!d) return null;
  const dt = new Date(d);
  return isNaN(dt.getTime()) ? null : dt;
}

function formatDate(d: Date | null): string {
  if (!d) return "";
  try {
    return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(d);
  } catch {
    return d.toISOString().split("T")[0];
  }
}

function isEnglishEnabled(status?: Record<string, string | number | boolean>): boolean {
  if (!status) return true;
  const v = status.en;
  if (v === undefined || v === null) return true;
  if (typeof v === "boolean") return v;
  if (typeof v === "number") return v === 1;
  if (typeof v === "string") return v === "1" || v.toLowerCase() === "true";
  return true;
}

async function fetchPodcasts(page = 1): Promise<PodcastsResponse> {
  const res = await fetch(`${API_URL}?page=${page}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = (await res.json()) as PodcastsResponse;
  return json;
}

const Podcasts: React.FC = () => {
  const [items, setItems] = useState<PodcastItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [currentPage] = useState(1);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const meta = await fetchPodcasts(currentPage);
        if (cancelled) return;

        const dataset = (meta.data || []).filter((it) => isEnglishEnabled(it.status));
        setItems(dataset);

      
      } catch (e: unknown) {
        if (!cancelled) {
    setError((e as Error)?.message || "Failed to fetch press releases");
  }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [currentPage]);

  const list = useMemo(() => items, [items]);

  return (
    <div className="pc-root">
      <style>{`
        .pc-root { display:flex; justify-content:center; background:#fff; }
        .pc-container { width:100%; max-width: 1100px; padding: clamp(16px, 3vw, 32px); }
        .pc-title { color:#092a3d; font-weight:800; letter-spacing:-0.02em; font-size: clamp(28px, 5vw, 48px); line-height:1.1; margin: 8px 0 24px; }
        .pc-list { display:grid; gap: clamp(18px, 3vw, 24px); }

        .pc-item { display:flex; grid-template-columns: 1fr; gap: 10px; padding: clamp(14px, 2.5vw, 18px); border:1px solid #e5edf4; border-radius: 16px; box-shadow: 0 8px 18px rgba(0,0,0,0.04); }
        .pc-heading { margin:0; color:#0a2a3d; font-weight:800; letter-spacing:-0.01em; font-size: clamp(18px, 3.2vw, 28px); }
        .pc-meta { display:flex; gap: 16px; color:#234457; font-size: 14px; }
        .pc-summary { color:#234457; font-size: clamp(14px, 2.2vw, 18px); line-height:1.6; margin: 4px 0 6px; }
        .pc-audio { width: 100%; }
        .pc-duration { color:#1a2c38; font-size: 13px; opacity: 0.9; }

        .pc-pagination { display:flex; gap: 10px; margin-top: 24px; align-items: center; }
        .pc-btn { padding: 8px 12px; border-radius: 8px; background: #0a2a3d; color: #fff; border: none; cursor: pointer; }
        .pc-btn[disabled] { opacity: 0.4; cursor: not-allowed; }
        .pc-pageinfo { color: #234457; font-size: 14px; }

        /* Skeleton */
        .sk-item { border:1px solid #e5edf4; border-radius: 16px; padding: clamp(14px, 2.5vw, 18px); }
        .sk-box { background: linear-gradient(90deg, #eef2f6 0%, #f6f9fc 50%, #eef2f6 100%); background-size:200% 100%; animation: pc-shimmer 1.4s linear infinite; border-radius: 8px; }
        .sk-title { height: 22px; width: 80%; margin-bottom: 8px; }
        .sk-meta { height: 12px; width: 40%; margin-bottom: 8px; }
        .sk-line { height: 16px; width: 95%; margin-bottom: 6px; }
        .sk-audio { height: 36px; width: 100%; }
        @keyframes pc-shimmer { 0%{ background-position: 200% 0 } 100%{ background-position: -200% 0 } }
      `}</style>

      <div className="pc-container">
        <h1 className="pc-title">Podcasts</h1>

        {loading && (
          <div className="pc-list" aria-busy>
            {Array.from({ length: 3 }).map((_, i) => (
              <div className="sk-item" key={i}>
                <div className="sk-box sk-title" />
                <div className="sk-box sk-meta" />
                <div className="sk-box sk-line" />
                <div className="sk-box sk-audio" />
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <p role="alert" style={{ color: "#b00020" }}>Error: {error}</p>
        )}

        {!loading && !error && list.length === 0 && (
          <p>No podcasts found.</p>
        )}

        {!loading && !error && list.length > 0 && (
          <div className="pc-list">
            {list.map((it,i) => {
              const title = toTitle(it);
              const summary = toSummary(it);
              const duration = it.podcast_duration || "";
              const date = formatDate(toDate(it));
              const mp3 = it.podcast_url;

              return (
               <div className="pc-item" key={i}>
                <Image src={album} alt="" width={200} height={200} loading="lazy"/>
                 <article key={it.id} className="w-full">
                  <h2 className="pc-heading">{title}</h2>
                  <div className="pc-meta">
                    {date && <span>{date}</span>}
                    {duration && <span className="pc-duration">Duration: {duration}</span>}
                  </div>
                  {summary && <p className="pc-summary">{summary}</p>}
                  {mp3 ? (
                    <audio className="pc-audio" controls preload="none" src={mp3}>
                      Your browser does not support the audio element.
                    </audio>
                  ) : (
                    <div style={{ color: "#b00020", fontSize: 14 }}>Audio unavailable</div>
                  )}
                </article>
               </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Podcasts;
