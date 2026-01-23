/* eslint-disable @typescript-eslint/no-explicit-any */
// File: component.client.tsx
'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { DropZone } from '@wecre8websites/strapi-page-builder-react';

export interface SectionProps {
  id?: string;
  isGlobal?: boolean;
  globalKey?: string;
  // layout selection
  layout?: 'flex' | 'grid';

  // flex options
  flexDirection?: 'row' | 'column';
  align?: 'start' | 'center' | 'end';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around';

  // grid options (base fallback)
  columns?: number;
  gap?: number; // gap in px (single field for all breakpoints)

  // responsive grid columns
  columnsMobile?: number;
  columnsTablet?: number;
  columnsDesktop?: number;

  // appearance
  padding?: string; // Tailwind classes (single field)
  backgroundColor?: string; // Tailwind or CSS color
  borderRadius?: string; // CSS border-radius value
  backgroundImage?: string; // image URL or strapi media object
  backgroundSize?: 'cover' | 'contain' | 'auto';
  backgroundPosition?: string; // e.g. 'center', 'top left', '50% 20%'
  backgroundOverlay?: string; // color string like 'rgba(0,0,0,0.4)' or '#00000080'

  // allowed children
  allow?: Array<{ name?: string } | string> | string;

  // OPTIONAL editor-only titles (added to match config fields)
  flexOptionsTitle?: string;
  gridOptionsTitle?: string;
}

type Breakpoint = 'mobile' | 'tablet' | 'desktop';

// Breakpoint thresholds (tweak to match your design system)
const MOBILE_MAX = 639; // <= 639px -> mobile
const TABLET_MAX = 1023; // 640 - 1023 -> tablet
// >=1024 -> desktop

const getBpFromWidth = (w: number): Breakpoint =>
  w <= MOBILE_MAX ? 'mobile' : w <= TABLET_MAX ? 'tablet' : 'desktop';

const useBreakpoint = (): Breakpoint => {
  const [bp, setBp] = useState<Breakpoint>(() =>
    typeof window !== 'undefined' ? getBpFromWidth(window.innerWidth) : 'desktop'
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const onResize = () => {
      const next = getBpFromWidth(window.innerWidth);
      setBp((prev) => (prev !== next ? next : prev));
    };

    window.addEventListener('resize', onResize);

    // Also trigger once to ensure correct initial value
    onResize();

    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return bp;
};

const Section: React.FC<SectionProps> = ({
  id = 'section',
  layout = 'flex',
  flexDirection = 'column',
  align = 'center',
  justify = 'center',
  columns = 3,
  gap = 24,
  columnsMobile,
  columnsTablet,
  columnsDesktop,
  padding = 'py-12 px-6',
  backgroundColor = 'transparent',
  backgroundImage = '',
  backgroundSize = 'cover',
  borderRadius = '',
  backgroundPosition = 'center',
  backgroundOverlay = '',
  allow,
}) => {
  const bp = useBreakpoint();

  // choose columns for current breakpoint (fallback order: responsive -> base `columns`)
  const effectiveColumns = useMemo(() => {
    if (bp === 'mobile' && typeof columnsMobile === 'number') return Math.max(1, columnsMobile);
    if (bp === 'tablet' && typeof columnsTablet === 'number') return Math.max(1, columnsTablet);
    if (bp === 'desktop' && typeof columnsDesktop === 'number') return Math.max(1, columnsDesktop);
    return Math.max(1, columns);
  }, [bp, columns, columnsMobile, columnsTablet, columnsDesktop]);

  const effectiveGap = gap;

  // alignment classes for items inside the container
  const alignCls =
    align === 'start' ? 'items-start' : align === 'end' ? 'items-end' : 'items-center';
  const justifyCls =
    justify === 'start'
      ? 'justify-start'
      : justify === 'end'
      ? 'justify-end'
      : justify === 'between'
      ? 'justify-between'
      : justify === 'around'
      ? 'justify-around'
      : 'justify-center';

  // normalize `allow` into a string array expected by DropZone
  let allowedArray: string[] | undefined;
  if (typeof allow === 'string') {
    allowedArray = allow.split(',').map((s) => s.trim()).filter(Boolean);
  } else if (Array.isArray(allow)) {
    const arr: string[] = [];
    for (const it of allow) {
      if (!it) continue;
      if (typeof it === 'string') arr.push(it);
      else if (typeof it === 'object' && (it as any).name) arr.push((it as any).name);
    }
    allowedArray = arr.length ? arr : undefined;
  }

  // container classes
  const containerBaseCls =
    layout === 'grid'
      ? `grid ${justifyCls} ${alignCls}`
      : `flex ${flexDirection === 'row' ? 'flex-row' : 'flex-col'} ${alignCls} ${justifyCls}`;

  // inline style: set gap + grid-template-columns when using grid
  const containerStyle: React.CSSProperties =
    layout === 'grid'
      ? {
          gap: `${effectiveGap}px`,
          gridTemplateColumns: `repeat(${effectiveColumns}, minmax(0, 1fr))`,
        }
      : {
          gap: `${effectiveGap}px`,
        };

  // Background handling
  const isTailwindBgClass = typeof backgroundColor === 'string' && backgroundColor.startsWith('bg-');
  const isGradientClass = typeof backgroundColor === 'string' && (backgroundColor.includes('gradient') || backgroundColor.includes('from-') || backgroundColor.includes('to-'));

  const sectionStyle: React.CSSProperties = {};

  if (!isTailwindBgClass && !isGradientClass && backgroundColor) {
    sectionStyle.background = backgroundColor;
  }
   if (!isTailwindBgClass && borderRadius) {
    sectionStyle.borderRadius = borderRadius;
  }

  // Resolve background image (accepts string or strapi-style object)
  const resolvedBackgroundImageUrl = useMemo(() => {
    if (!backgroundImage) return '';
    if (typeof backgroundImage === 'string') {
      const s = backgroundImage.trim();
      if (s.startsWith('http') || s.startsWith('data:')) return s;
      return s.startsWith('/') ? `${process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL_FOR_IMAGES}${s}` : `${process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL_FOR_IMAGES}/${s}`;
    }
    try {
      const obj = backgroundImage as any;
      const candidate =
        obj.url ||
        obj.src ||
        obj.data?.attributes?.url ||
        obj.attributes?.url ||
        (typeof obj === 'string' ? obj : undefined);
      if (!candidate) return '';
      const s = candidate.trim();
      if (s.startsWith('http') || s.startsWith('data:')) return s;
      return s.startsWith('/') ? `${process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL_FOR_IMAGES}${s}` : `${process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL_FOR_IMAGES}/${s}`;
    } catch {
      return '';
    }
  }, [backgroundImage]);

  if (resolvedBackgroundImageUrl) {
    sectionStyle.backgroundImage = `url(${resolvedBackgroundImageUrl})`;
    sectionStyle.backgroundSize = backgroundSize || 'cover';
    sectionStyle.backgroundPosition = backgroundPosition || 'center';
    sectionStyle.backgroundRepeat = 'no-repeat';
  }

  const showOverlay = Boolean(resolvedBackgroundImageUrl && backgroundOverlay);

  // wrapper class: if backgroundColor is tailwind class or gradient, include it; otherwise rely on inline styles
  const wrapperClass = `${(isTailwindBgClass || isGradientClass) ? backgroundColor : ''} ${padding} relative overflow-hidden`;

  return (
    <section id={id} className={`${wrapperClass} stats-section`} style={sectionStyle}>
      {showOverlay && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: backgroundOverlay,
            pointerEvents: 'none',
          }}
        />
      )}

      <DropZone
        zone={`${id}-dropzone`}
        className={`${containerBaseCls} w-full`}
        style={containerStyle as any}
        allow={allowedArray}
      />
    </section>
  );
};

export default Section;
