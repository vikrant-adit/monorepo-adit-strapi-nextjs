'use client';
import React from 'react';
import DOMPurify from 'dompurify';
import Image from 'next/image';
const imageBaseUrl = process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL_FOR_IMAGES;
export type FeatureHeroImage = {
  src?: string;
  alt?: string;
};

export type FeatureHeroProps = {
  iconUrl?: FeatureHeroImage;
  title?: string;
  description?: string;
  image?: FeatureHeroImage;
  background?: string;
  position?: 'relative' | 'absolute' | 'fixed';
  className?: string;
  zIndex?: number;
};

const FeatureHero: React.FC<FeatureHeroProps> = ({
  iconUrl,
  title = 'All-In-One VOIP Phone System',
  description = 'Centralize patient communication with secure calling, texting & reminders.',
  image,
  background = '#06a6d6',
  position = 'relative',
  className = '',
  zIndex = 50,
}) => {
  const safeDescription = DOMPurify.sanitize(description, {
    USE_PROFILES: { html: true },
  });

  const isTailwindBg = typeof background === 'string' && background.startsWith('bg-');
  const wrapperStyle: React.CSSProperties = isTailwindBg ? { zIndex } : { background, zIndex };

  return (
    <section
      className={`${position} ${className}`}
      style={wrapperStyle}
      role="region"
      aria-label="Feature hero section"
    >
      <div className="max-w-7xl mx-auto px-6 ">
        <div className="flex flex-col gap-4 items-center">
          {/* Left: Icon + Text */}
          <div className="flex flex-row text-center items-center gap-4 pt-4 md:text-left">
            {iconUrl && (
              <div className="mb-4 inline-block">
                <Image src={`${imageBaseUrl}${iconUrl.src}`} alt="icon" width={40} height={40} className="w-10 h-10 object-contain mx-auto md:mx-0" unoptimized />
              </div>
            )}
            {title && (
              <h1 className="text-3xl font-extrabold text-white leading-tight mb-4">
                {title}
              </h1>
            )}
         
          </div>
            <div className='text-4xl font-extrabold text-center'>
                   {description && (
              <div
                className="prose-sm  text-white/95"
                dangerouslySetInnerHTML={{ __html: safeDescription }}
              />
            )}
            </div>
          {/* Right: Image */}
          <div className="">
            {image?.src ? (
              <Image
                src={`${imageBaseUrl}${image.src}`}
                alt={image.alt || 'Feature image'}
                width={720}
                height={500}
                className="w-full max-w-[720px]  object-contain"
                unoptimized
              />
            ) : (
              <div className="w-full max-w-[720px] h-48 md:h-64 rounded-lg bg-white/10 flex items-center justify-center text-white/60">
                No image selected
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureHero;
