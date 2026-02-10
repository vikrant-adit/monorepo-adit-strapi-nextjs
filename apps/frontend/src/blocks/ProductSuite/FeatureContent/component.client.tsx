/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React from 'react';
import DOMPurify from 'dompurify';
import Image from 'next/image';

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
  layout?: 'grid' | 'flex';
  flexDirection?: 'row' | 'column';
  gap?: number;
  imagePreset?: 'small' | 'medium' | 'large' | 'contain' | 'cover' | 'custom';
  customWidth?: string;
  padding?: string; // tailwind padding like "py-16 px-6"
  className?: string;

  // background can be tailwind OR css
  background?: string;
  position?: 'relative' | 'absolute' | 'fixed';
  zIndex?: number;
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

function getImageWidth(preset?: string, customWidth?: string): { className?: string; style?: React.CSSProperties } {
  switch (preset) {
    case 'small':
      return { className: 'max-w-[320px]' };
    case 'medium':
      return { className: 'max-w-[520px]' };
    case 'large':
      return { className: 'max-w-[820px]' };
    case 'contain':
      return { style: { objectFit: 'contain' } };
    case 'cover':
      return { style: { objectFit: 'cover' } };
    case 'custom':
      return customWidth ? { style: { maxWidth: customWidth } } : { className: 'max-w-[520px]' };
    default:
      return { className: 'max-w-[680px]' };
  }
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

  layout = 'grid',
  flexDirection = 'row',
  gap = 48,
  imagePreset = 'medium',
  customWidth = '520px',
  padding = 'py-12 sm:py-16 md:py-20 px-3 sm:px-6 md:px-8',
  className = '',

  background = DEFAULT_BG,
  position = 'relative',
  zIndex = 10,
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
    <div className="w-full max-w-xl mx-auto text-center md:text-left">
      {title && (
        <h2
          className={[
            'font-extrabold leading-[1.05] text-center md:text-left',
            titleSizeStyle.className,
            // force reduced mobile size, keep md+ larger
            'text-xl md:text-4xl',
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
            'mt-4 sm:mt-6 md:mt-8 leading-relaxed space-y-3 sm:space-y-4 text-center md:text-left mx-auto md:mx-0',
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
        <div className="mt-6 sm:mt-8 md:mt-10 flex justify-center md:justify-start">
          <a
            href={buttonUrl}
            className="inline-flex items-center justify-center rounded-full bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 sm:px-6 md:px-7 py-2 sm:py-3 text-sm sm:text-base transition"
            rel="noopener noreferrer"
          >
            {buttonText}
          </a>
        </div>
      )}
    </div>
  );

  const imageWidthStyle = getImageWidth(imagePreset, customWidth);

  const Media = (
    <div className="flex justify-center w-full">
      {resolvedImageSrc ? (
        <div className={`${imageWidthStyle.className || ''} overflow-hidden w-full sm:w-auto`} style={imageWidthStyle.style}>
          <img src={resolvedImageSrc} alt={image?.alt ?? 'Feature image'} className="w-full h-auto object-contain" />
        </div>
      ) : (
        <div className={`${imageWidthStyle.className || ''} h-[240px] sm:h-[280px] md:h-[320px] bg-white overflow-hidden flex items-center justify-center text-slate-400 w-full sm:w-auto`} style={imageWidthStyle.style}>
          No image selected
        </div>
      )}
    </div>
  );

  // Determine layout classes
  const layoutClass = layout === 'flex' 
    ? `flex flex-col sm:flex-${flexDirection} ${flexDirection === 'column' ? 'flex-col' : 'sm:flex-row'}`
    : 'grid grid-cols-1 md:grid-cols-2 items-center';

  const sectionClass = position ? `${position}` : 'relative';
  const sectionStyle: React.CSSProperties = {
    ...(zIndex !== undefined && { zIndex }),
  };

  return (
    <section className={`${bgClass} ${padding} ${className} ${sectionClass}`} style={{ ...bgStyle, ...sectionStyle }}>
      <div className="max-w-7xl mx-auto w-full px-0">
        <div
          className={`${layoutClass} items-center`}
          style={{ gap: layout === 'flex' ? `clamp(1.5rem, 5vw, ${gap}px)` : undefined }}
        >
          <div className={imagePosition === 'left' ? 'md:order-last' : ''}>
            {Content}
          </div>
          <div className={imagePosition === 'left' ? 'md:order-first' : ''}>
            {Media}
          </div>
        </div>
      </div>
    </section>
  );
}
