/* eslint-disable @typescript-eslint/no-explicit-any */
// File: component.client.tsx
'use client';
import React from 'react';
import DOMPurify from 'dompurify';

export type FeatureSplitProps = {
  title?: string;
  titleSize?: string; // either 'text-3xl' (tailwind class) or '45px' / '2.5rem'
  titleColor?: string; // either 'text-red-500' (tailwind class) or '#123456' / 'rgb(0,0,0)'
  description?: string; // HTML allowed
  buttonText?: string;
  buttonUrl?: string;
  image?: { src?: string; alt?: string };
  imagePosition?: 'left' | 'right'; // which side the image shows on larger screens
  layout?: 'grid' | 'flex'; // choose rendering mode
  flexDirection?: 'row' | 'column'; // used when layout === 'flex'
  gap?: number; // gap in px between columns / flex items
  padding?: string; // Tailwind padding classes, e.g. 'py-16 px-6'
  background?: string; // CSS color or Tailwind bg class
  position?: 'relative' | 'absolute' | 'fixed';
  className?: string;
  zIndex?: number;
  // simple sizing: 'small'|'medium'|'large'|'custom'
  imagePreset?: 'small' | 'medium' | 'large' | 'contain' | 'cover' | 'custom';
  customWidth?: string; // used when imagePreset === 'custom'
};

const FeatureSplit: React.FC<FeatureSplitProps> = ({
  title = 'Say Goodbye to Missed Calls and Hello to Growth',
  titleSize = '',
  titleColor = '',
  description = '<p>Manage calls, texts, and faxes in one place with an easy-to-install VoIP phone system.</p>',
  buttonText = 'Optimize Your Practice',
  buttonUrl = '#',
  image,
  imagePosition = 'right',
  layout = 'grid', // default to grid (two-column)
  flexDirection = 'row', // for layout === 'flex'
  gap = 32,
  padding = 'py-16 px-6', // default padding
  background = '#ffffff',
  position = 'relative',
  className = '',
  zIndex = 10,
  imagePreset = 'medium',
  customWidth = '520px',
}) => {
  const safeDescription = DOMPurify.sanitize(description, { USE_PROFILES: { html: true } });

  const isTailwindBg = typeof background === 'string' && background.startsWith('bg-');
  const wrapperStyle: React.CSSProperties = isTailwindBg ? { zIndex } : { background, zIndex };

  const getImgStyle = (): React.CSSProperties | undefined => {
    switch (imagePreset) {
      case 'small':
        return { maxWidth: '320px' };
      case 'medium':
        return { maxWidth: '520px' };
      case 'large':
        return { maxWidth: '820px' };
      case 'contain':
        return { maxWidth: '100%', height: 'auto' };
      case 'cover':
        return { width: '100%', height: '320px', objectFit: 'cover' } as React.CSSProperties;
      case 'custom':
        return { maxWidth: customWidth };
      default:
        return undefined;
    }
  };

  const imgStyle = getImgStyle();

  // title size handling: tailwind class or raw CSS size
  const isTailwindTextClass = typeof titleSize === 'string' && titleSize.trim().startsWith('text-');
  const isTailwindColorClass = typeof titleColor === 'string' && titleColor.trim().startsWith('text-');

  // inline style: fontSize and inline color (if titleColor is not a tailwind class)
  const titleInlineStyle: React.CSSProperties | undefined = (() => {
    const s: React.CSSProperties = {};
    if (!isTailwindTextClass && titleSize) s.fontSize = titleSize as any;
    if (!isTailwindColorClass && titleColor) s.color = titleColor as any;
    return Object.keys(s).length ? s : undefined;
  })();

  // className: base + optional tailwind size and tailwind color class
  const titleClassName = [
    'font-extrabold',
    'leading-tight',
    'mb-6',
    // default text color is slate-900; if user provided a tailwind color class we also include it (it will override)
    'text-slate-900',
    isTailwindTextClass ? titleSize : 'text-[45px]',
    isTailwindColorClass ? `text-[${titleColor}]` : `text-[black]`,
  ]
    .filter(Boolean)
    .join(' ');

  // content & media blocks
  const content = (
    <div className="max-w-xl">
      {title && (
        <h2 className={titleClassName} style={titleInlineStyle}>
          {title}
        </h2>
      )}
      {description && (
        <div
          className="text-base md:text-lg text-slate-700 mb-8"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: safeDescription }}
        />
      )}
      {buttonText && (
        <a
          href={buttonUrl}
          className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-medium px-5 py-2 rounded-full transition"
          rel="noopener noreferrer"
        >
          {buttonText}
        </a>
      )}
    </div>
  );

  const media = (
    <div className="w-full flex justify-center">
      {image?.src ? (
        <img
          src={image.src.startsWith('http') ? image.src : `${process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL_FOR_IMAGES}${image.src}`}
          alt={image.alt ?? 'Feature image'}
          style={imgStyle}
          className={`${imagePreset === 'cover' ? 'object-cover w-full' : 'object-contain'}`}
        />
      ) : (
        <div className="w-full max-w-[520px] h-56 bg-slate-100 rounded-md flex items-center justify-center text-slate-400">
          No image selected
        </div>
      )}
    </div>
  );

  // generate container classes & style depending on layout
  const containerClass =
    layout === 'grid'
      ? `grid ${className}`
      : `flex ${className} ${flexDirection === 'row' ? 'flex-row' : 'flex-col'} items-center`;

  const containerStyle: React.CSSProperties =
    layout === 'grid'
      ? {
          gap: `${gap}px`,
          gridTemplateColumns: 'repeat(1, minmax(0, 1fr))', // mobile 1 column; md behavior handled by class below
        }
      : {
          gap: `${gap}px`,
        };

  // For MD screens: if grid -> 2 columns; if flex -> use flexDirection class.
  const mdBehavior =
    layout === 'grid'
      ? 'md:grid-cols-2'
      : flexDirection === 'row'
      ? 'md:flex-row'
      : 'md:flex-col';

  return (
    <section
      className={`${position} ${padding} ${className}`}
      style={isTailwindBg ? wrapperStyle : { background, zIndex }}
      role="region"
      aria-label="Feature split"
      data-image-position={imagePosition}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`${containerClass} ${mdBehavior} items-center w-full`}
          style={containerStyle as React.CSSProperties}
        >
          {imagePosition === 'left' ? (
            <>
              <div>{media}</div>
              <div>{content}</div>
            </>
          ) : (
            <>
              <div>{content}</div>
              <div>{media}</div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeatureSplit;
