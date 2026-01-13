/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import React from 'react';

export type CarouselItem = {
  id?: string | number;
  text?: string;
  name?: string;
  role?: string;
  image?: any; // may be string or nested object
};

export interface CarouselProps {
  items?: CarouselItem[];
    isGlobal?: boolean;
  globalKey?: string;
}

/** walk a node and return the deepest string-looking src/url found (depth-first) */
const findDeepestSrc = (v: any): string => {
  if (!v) return '';
  let found: string | null = null;

  const walk = (node: any) => {
    if (!node) return;
    if (typeof node === 'string') {
      found = node;
      return;
    }
    if (Array.isArray(node)) {
      for (const it of node) walk(it);
      return;
    }
    if (typeof node === 'object') {
      // check common fields that contain URLs
      const cand = node.src || node.url || node.data?.attributes?.url || node.attributes?.url;
      if (cand && typeof cand === 'string') found = cand;
      if (node.avatar) walk(node.avatar);
      // walk other keys too (safe)
      for (const k of Object.keys(node)) {
        if (k === '__visited') continue;
        try { walk(node[k]); } catch {}
      }
    }
  };

  walk(v);
  return found || '';
};

const resolveSrc = (raw?: string) => {
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw) || /^\/\//.test(raw)) return raw;
  const base = (process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL_FOR_IMAGES || process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL || '').replace(/\/$/, '');
  if (!base) return raw;
  if (raw.startsWith('/')) return `${base}${raw}`;
  return `${base}/${raw.replace(/^\/+/, '')}`;
};

export default function Carousel({ items = [] }: CarouselProps) {
  const safeItems = Array.isArray(items) ? items : [];

  return (
    <div className="w-full m-auto py-10 overflow-hidden">
  {/* Added pt-10 to the wrapper to ensure the 'popping out' heads don't get cut off */}
  <div className="flex overflow-x-auto justify-center gap-8 px-4 pt-10 snap-x snap-mandatory">
    {safeItems.map((it, i) => {
      const deep = findDeepestSrc(it.image ?? it);
      const src = resolveSrc(deep);
      const alt = it?.image?.alt || it?.name || 'avatar';

      return (
        <div 
          key={it.id ?? i} 

          className="relative max-w-[300px] min-w-[300px]  snap-center bg-white rounded-2xl shadow p-8 text-center"
        >
       
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            {src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img 
                src={src} 
                alt={alt} 
                // Ensure bg-white is here to match the card background behind the rounded corners if transparent
                className="w-22 h-22 rounded-full object-cover border-4 border-white shadow-md bg-white" 
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-slate-200 border-4 border-white shadow-md" />
            )}
          </div>

          <div className="mt-8">
            <div className="font-semibold text-[17px] text-slate-900">{it.name}</div>
            <div className="text-[10px] text-gray-500 mb-4">{it.role}</div>
            <p className="text-black text-[12px] leading-relaxed">{it.text}</p>
          </div>
        </div>
      );
    })}
  </div>
</div>
  );
}
