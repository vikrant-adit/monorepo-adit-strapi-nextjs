'use client';
import React from 'react';
import { useEditorGlow } from '@/hooks/useEditorGlow';

export interface DividerProps {
  color?: string;
  thickness?: number;
  width?: string;
  position?: 'top' | 'center' | 'bottom';
  styleType?: 'solid' | 'dashed' | 'dotted';
  marginTop?: number;
  marginBottom?: number;
  positionVertical?: 'top' | 'center' | 'bottom';
  positionHorizontal?: 'top' | 'center' | 'bottom';

  // 🆕 Label options
  label?: string;
  labelColor?: string;
  labelSize?: number;
  labelGap?: number;

  isGlobal?: boolean;
  globalKey?: string;
}

const Divider: React.FC<DividerProps> = ({
  color = '#e5e7eb',
  thickness = 1,
  width = '100%',
  positionVertical = 'center',
  positionHorizontal = 'center',
  styleType = 'solid',
  marginTop = 20,
  marginBottom = 20,
  label = '',
  labelColor = '#374151',
  labelSize = 14,
  labelGap = 8,
  isGlobal,
}) => {
  const { shouldGlow } = useEditorGlow(isGlobal);

  const alignItems =
    positionVertical === 'top'
      ? 'flex-start'
      : positionVertical === 'bottom'
      ? 'flex-end'
      : 'center';

  const hasLabel = label && label.trim().length > 0;

  return (
    <div className={shouldGlow ? 'editor-global-glow' : ''}>
      <div
        className="divider-block flex w-full"
        style={{
          justifyContent: positionHorizontal,
          alignItems,
          marginTop,
          marginBottom,
        }}
      >
        {hasLabel ? (
          <div
            className="flex items-center w-full"
            style={{
              width,
              justifyContent: positionHorizontal,
              gap: labelGap,
            }}
          >
            <div
              className="flex-1"
              style={{
                borderBottom: `${thickness}px ${styleType} ${color}`,
              }}
            />
            <span
              className="divider-label text-center whitespace-nowrap"
              style={{
                color: labelColor,
                fontSize: labelSize,
                padding: `0 ${labelGap}px`,
              }}
            >
              {label}
            </span>
            <div
              className="flex-1"
              style={{
                borderBottom: `${thickness}px ${styleType} ${color}`,
              }}
            />
          </div>
        ) : (
          <div
            className="divider-line"
            style={{
              width,
              borderBottom: `${thickness}px ${styleType} ${color}`,
            }}
          />
        )}
      </div>
    </div>
  );
};

export default Divider;
