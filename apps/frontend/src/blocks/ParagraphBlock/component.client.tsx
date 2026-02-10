/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import React from 'react';
import { useEditorGlow } from '@/hooks/useEditorGlow';

export interface ParagraphBlockProps {
  text?: string;
  align?: 'left' | 'center' | 'right';
  size?: number; // px
  color?: string; // either 'text-red-500' OR '#123456' / 'rgb(0,0,0)'
  isGlobal?: boolean;
  globalKey?: string;
}

const ParagraphBlock: React.FC<ParagraphBlockProps> = ({
  text = 'Your paragraph text goes here...',
  align = 'left',
  size = 16,
  color = '',
  isGlobal,
}) => {
  const { shouldGlow } = useEditorGlow(isGlobal);

  // alignment -> safe tailwind class
  const alignClass =
    align === 'left'
      ? 'text-left'
      : align === 'right'
      ? 'text-right'
      : 'text-center';

  // determine if color is a tailwind class
  const isTailwindColor =
    typeof color === 'string' && color.trim().startsWith('text-');

  // build className
  const responsiveSize = typeof size === 'number' && size > 16 ? 'text-sm sm:text-base md:text-lg' : 'text-xs sm:text-sm md:text-base';
  const className = [
    'my-2',
    'px-3 sm:px-6',
    alignClass,
    isTailwindColor ? color : 'text-gray-700',
    responsiveSize,
  ]
    .filter(Boolean)
    .join(' ');

  // inline style
  const inlineStyle: React.CSSProperties = {};
  if (!isTailwindColor && color) inlineStyle.color = color as any;
  if (typeof size === 'number') inlineStyle.fontSize = `${size}px`;

  return (
    <div className={shouldGlow ? 'editor-global-glow' : ''}>
      <p className={className} style={inlineStyle}>
        {text}
      </p>
    </div>
  );
};

export default ParagraphBlock;
