/* eslint-disable @typescript-eslint/no-explicit-any */
// File: component.client.tsx
'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { DropZone } from '@wecre8websites/strapi-page-builder-react';

export interface SectionProps {
  id?: string;
  isGlobal?: boolean;
  globalKey?: string;

  layout?: 'flex' | 'grid';

  // flex
  flexDirection?: 'row' | 'column';
  align?: 'start' | 'center' | 'end';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around';
  flexWrap?: 'wrap' | 'nowrap';

  // grid
  columns?: number;
  gap?: number;
  columnsMobile?: number;
  columnsTablet?: number;
  columnsDesktop?: number;

  // appearance
  padding?: string;
  paddingMobile?: string;
  paddingTablet?: string;
 

  marginTop?: string;
  marginBottom?: string;

  backgroundColor?: string;
  borderRadius?: string;
  backgroundImage?: string;
  backgroundSize?: 'cover' | 'contain' | 'auto';
  backgroundPosition?: string;
  backgroundOverlay?: string;

  // sizing
  minHeight?: string;

  // container
  container?: 'full' | 'screen' | '7xl' | '6xl' | '5xl' | 'custom';
  maxWidth?: string;

  // visibility
  hideOnMobile?: boolean;
  hideOnTablet?: boolean;
  hideOnDesktop?: boolean;

  // positioning
  position?: 'static' | 'relative' | 'absolute';
  zIndex?: number;
  overflow?: 'visible' | 'hidden' | 'auto';

  allow?: Array<{ name?: string } | string> | string;
}

type Breakpoint = 'mobile' | 'tablet' | 'desktop';

const MOBILE_MAX = 639;
const TABLET_MAX = 1023;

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
    onResize();
    return () => window.removeEventListener('resize', onResize);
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
  flexWrap = 'nowrap',

  padding = 'py-12 px-6',
  paddingMobile,
  paddingTablet,
  

  marginTop = '',
  marginBottom = '',

  backgroundColor = 'transparent',
  backgroundImage = '',
  backgroundSize = 'cover',
  borderRadius = '',
  backgroundPosition = 'center',
  backgroundOverlay = '',

  minHeight = '',

  container = '7xl',
  maxWidth = '',

  hideOnMobile,
  hideOnTablet,
  hideOnDesktop,

  position = 'relative',
  zIndex,
  overflow = 'visible',

  allow,
}) => {
  const bp = useBreakpoint();

  const effectiveColumns = useMemo(() => {
    if (bp === 'mobile' && typeof columnsMobile === 'number') return Math.max(1, columnsMobile);
    if (bp === 'tablet' && typeof columnsTablet === 'number') return Math.max(1, columnsTablet);
    if (bp === 'desktop' && typeof columnsDesktop === 'number') return Math.max(1, columnsDesktop);
    return Math.max(1, columns);
  }, [bp, columns, columnsMobile, columnsTablet, columnsDesktop]);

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

  const wrapCls = flexWrap === 'wrap' ? 'flex-wrap' : 'flex-nowrap';

  // allow normalize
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

  const containerBaseCls =
    layout === 'grid'
      ? `grid ${justifyCls} ${alignCls}`
      : `flex ${flexDirection === 'row' ? 'flex-row' : 'flex-col'} ${wrapCls} ${alignCls} ${justifyCls}`;

  const containerStyle: React.CSSProperties =
    layout === 'grid'
      ? {
          gap: `${gap}px`,
          gridTemplateColumns: `repeat(${effectiveColumns}, minmax(0, 1fr))`,
        }
      : { gap: `${gap}px` };

  // container width classes
  const containerWidthCls =
    container === 'full'
      ? 'w-full'
      : container === 'screen'
      ? 'max-w-screen-xl mx-auto'
      : container === '6xl'
      ? 'max-w-6xl mx-auto'
      : container === '5xl'
      ? 'max-w-5xl mx-auto'
      : container === 'custom'
      ? `${maxWidth} mx-auto`
      : 'max-w-7xl mx-auto';

  // responsive padding
  const responsivePadding = `
    ${paddingMobile || padding}
    ${paddingTablet ? `md:${paddingTablet}` : ''}
    ${padding ? `lg:${padding}` : ''}
  `;

  // visibility
  const visibilityCls = `
    ${hideOnMobile ? 'hidden sm:block' : ''}
    ${hideOnTablet ? 'md:hidden lg:block' : ''}
    ${hideOnDesktop ? 'lg:hidden' : ''}
  `;

  // wrapper classes


const sectionStyle: React.CSSProperties = {};

if (borderRadius) sectionStyle.borderRadius = borderRadius;
if (zIndex !== undefined) sectionStyle.zIndex = zIndex;

// Detect if backgroundColor is a raw color
const isRawColor =
  backgroundColor?.startsWith('#') ||
  backgroundColor?.startsWith('rgb') ||
  backgroundColor?.startsWith('linear');

if (isRawColor) {
  sectionStyle.background = backgroundColor;
}
const wrapperClass = `
  ${!isRawColor ? backgroundColor : ''}
  ${responsivePadding}
  ${marginTop}
  ${marginBottom}
  ${minHeight}
  ${visibilityCls}
  ${position}
  ${overflow}
  relative
`.trim();


  return (
    <section id={id} className={`${wrapperClass} stats-section`} style={sectionStyle}>
      <div className={containerWidthCls}>
        <DropZone
          zone={`${id}-dropzone`}
          className={`${containerBaseCls} w-full`}
          style={containerStyle as any}
          allow={allowedArray}
        />
      </div>
    </section>
  );
};

export default Section;
