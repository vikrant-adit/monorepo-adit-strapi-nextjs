/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import React from 'react';

import { useEditorGlow } from '@/hooks/useEditorGlow';
export interface HeadingBlockProps {
  text?: string;
  align?: 'left' | 'center' | 'right';
    isGlobal?: boolean;
  globalKey?: string;
  level?: number; // h1–h6
  // `textColor` can be a Tailwind class like 'text-red-500' OR a raw color string like '#123456' or 'rgb(10,20,30)'
  textColor?: string;
  // `fontSize` can be a Tailwind class like 'text-2xl' OR a raw size like '32px' or '2rem'
  fontSize?: string;
}

const HeadingBlock: React.FC<HeadingBlockProps> = ({
  text = 'Your Heading Here',
  textColor = '',
  align = 'center',
  fontSize = '', // use responsive defaults when not provided
    isGlobal
}) => {
  const Tag = (`h1` as unknown) as keyof JSX.IntrinsicElements;

    const { shouldGlow } = useEditorGlow(isGlobal);
  // decide if fontSize is a tailwind class or raw CSS value
  const isTailwindFontSize = typeof fontSize === 'string' && fontSize.trim().startsWith('text-');
  const isTailwindColor = typeof textColor === 'string' && textColor.trim().startsWith('text-');

  const inlineStyle: React.CSSProperties = {};
  if (!isTailwindFontSize && fontSize) {
    inlineStyle.fontSize = fontSize as any;
  }
  if (!isTailwindColor && textColor) {
    inlineStyle.color = textColor as any;
  }

  // alignment class for tailwind
  const alignClass = align === 'left' ? 'text-left' : align === 'right' ? 'text-right' : 'text-center';

  // build className including optional tailwind font-size and color classes
  const className = [
    'font-bold',
    'my-1',
    'leading-tight',
    alignClass,
    isTailwindFontSize ? fontSize : '',
    !isTailwindFontSize && !fontSize ? 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl' : '',
    isTailwindColor ? textColor : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag className={className + (shouldGlow ? ' editor-global-glow' : '')} style={inlineStyle}>
      {text}
    </Tag>
  );
};

export default HeadingBlock;
