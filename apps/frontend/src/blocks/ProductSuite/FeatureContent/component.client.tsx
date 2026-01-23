/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React from 'react';
import DOMPurify from 'dompurify';

export type FeatureSplitProps = {
  title?: string;

  // dynamic styles
  titleSize?: string; // tailwind class: "text-4xl" OR raw: "48px"
  titleColor?: string; // tailwind: "text-slate-900" OR raw: "#111827"

  description?: string; // HTML allowed
  descriptionSize?: string; // tailwind class OR raw: "18px"
  descriptionColor?: string; // tailwind class OR raw color

  buttonText?: string;
  buttonUrl?: string;

  image?: { src?: string; alt?: string };
  imagePosition?: 'left' | 'right';

  // layout
  gap?: number;
  padding?: string; // tailwind padding like "py-16 px-6"
  className?: string;

  // background can be tailwind OR css
  background?: string;
};

const DEFAULT_BG =
  'bg-[radial-gradient(109.01%_109.01%_at_46.76%_154.25%,_#25A8E0_0%,_rgba(255,255,255,0)_100%)]';

function isTailwindClass(v?: string) {
  if (!v) return false;
  return (
    v.startsWith('bg-') ||
    v.startsWith('text-') ||
    v.startsWith('from-') ||
    v.startsWith('to-') ||
    v.startsWith('via-') ||
    v.includes('gradient')
  );
}

function getTextStyle(value?: string) {
  // if tailwind -> return as class
  if (!value) return { className: '', style: undefined as React.CSSProperties | undefined };

  const trimmed = value.trim();

  // tailwind text class
  if (trimmed.startsWith('text-') || trimmed.startsWith('leading-') || trimmed.startsWith('font-')) {
    return { className: trimmed, style: undefined };
  }

  // raw css size like "48px" / "2.5rem"
  if (trimmed.includes('px') || trimmed.includes('rem') || trimmed.includes('em')) {
    return { className: '', style: { fontSize: trimmed } };
  }

  // raw color like "#111827" / "rgb(...)"
  if (trimmed.startsWith('#') || trimmed.startsWith('rgb')) {
    return { className: '', style: { color: trimmed } };
  }

  // fallback: treat as tailwind anyway
  return { className: trimmed, style: undefined };
}

export default function FeatureSplit({
  title = "Keep your team aligned with Adit’s task management software",
  titleSize = 'text-4xl md:text-6xl',
  titleColor = 'text-slate-900',

  description = `<p>Manage your entire workflow directly in Adit. Assign tasks, automate follow-ups, and connect every action to a patient or conversation.</p>
<p>From daily to-dos to recurring workflows, Adit tasks ensures your team stays productive without juggling extra tools.</p>`,
  descriptionSize = 'text-base md:text-lg',
  descriptionColor = 'text-slate-700',

  buttonText = 'Schedule a Demo',
  buttonUrl = '#',

  image,
  imagePosition = 'right',

  gap = 48,
  padding = 'py-16 md:py-20 px-6',
  className = '',

  background = DEFAULT_BG,
}: FeatureSplitProps) {
  const safeDescription = DOMPurify.sanitize(description, { USE_PROFILES: { html: true } });

  const bgClass = isTailwindClass(background) ? background : '';
  const bgStyle: React.CSSProperties | undefined = isTailwindClass(background)
    ? undefined
    : { background };

  const titleSizeStyle = getTextStyle(titleSize);
  const titleColorStyle = getTextStyle(titleColor);

  const descSizeStyle = getTextStyle(descriptionSize);
  const descColorStyle = getTextStyle(descriptionColor);

  const resolvedImageSrc = image?.src
    ? image.src.startsWith('http')
      ? image.src
      : `${process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL_FOR_IMAGES}${image.src}`
    : null;

  const Content = (
    <div className="max-w-xl">
      {title && (
        <h2
          className={[
            'font-extrabold leading-[1.05]',
            titleSizeStyle.className,
            titleColorStyle.className,
          ]
            .filter(Boolean)
            .join(' ')}
          style={{ ...(titleSizeStyle.style || {}), ...(titleColorStyle.style || {}) }}
        >
          {title}
        </h2>
      )}

      {description && (
        <div
          className={[
            'mt-6 leading-relaxed space-y-4',
            descSizeStyle.className,
            descColorStyle.className,
          ]
            .filter(Boolean)
            .join(' ')}
          style={{ ...(descSizeStyle.style || {}), ...(descColorStyle.style || {}) }}
          dangerouslySetInnerHTML={{ __html: safeDescription }}
        />
      )}

      {buttonText && (
        <div className="mt-10">
          <a
            href={buttonUrl}
            className="inline-flex items-center justify-center rounded-full bg-orange-500 hover:bg-orange-600 text-white font-medium px-7 py-3 transition"
            rel="noopener noreferrer"
          >
            {buttonText}
          </a>
        </div>
      )}
    </div>
  );

  const Media = (
    <div className="w-full flex justify-center md:justify-end">
      {resolvedImageSrc ? (
        <div className="w-full max-w-[680px] rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
          <img src={resolvedImageSrc} alt={image?.alt ?? 'Feature image'} className="w-full h-auto object-contain" />
        </div>
      ) : (
        <div className="w-full max-w-[680px] h-[320px] rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.08)] flex items-center justify-center text-slate-400">
          No image selected
        </div>
      )}
    </div>
  );

  return (
    <section className={`${bgClass} ${padding} ${className}`} style={bgStyle}>
      <div className="max-w-7xl mx-auto">
        <div
          className="grid grid-cols-1 md:grid-cols-2 items-center"
          style={{ gap: `${gap}px` }}
        >
          {imagePosition === 'left' ? (
            <>
              {Media}
              {Content}
            </>
          ) : (
            <>
              {Content}
              {Media}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
