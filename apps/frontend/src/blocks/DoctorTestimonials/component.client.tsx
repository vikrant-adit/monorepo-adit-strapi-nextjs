
'use client';
import { resolveImageUrl } from '@/lib/imageResolver';
import Image from 'next/image';
import React, { useState } from 'react';
import { useEditorGlow } from '@/hooks/useEditorGlow';

export type DoctorTestimonialItem = {
  id: string;
  name: string;
  title: string;
  website?: string;
  quote: string;
  videoUrl: string;
  videoThumbnail: string;
  avatar: string;
};

export type DoctorTestimonialsProps = {
  heading?: string;
  items?: DoctorTestimonialItem[];
  background?: string;
    isGlobal?: boolean;
  globalKey?: string;
};

const DoctorTestimonials: React.FC<DoctorTestimonialsProps> = ({
  heading = 'What our doctors have to say',
  items = [],
  background = '#e9f9ff',
  isGlobal
}) => {
  const { shouldGlow } = useEditorGlow(isGlobal);
  const [activeIndex, setActiveIndex] = useState(0);
  const [openVideo, setOpenVideo] = useState(false);

  const active = items[activeIndex];
  if (!active) return null;


  return (
<div className={shouldGlow ? 'editor-global-glow' : ''}>
        <section
        style={{
          padding: 'clamp(32px, 6vw, 72px) clamp(16px, 4vw, 56px) clamp(48px, 8vw, 96px)',
          background,
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(24px, 5vw, 48px)' }} className="md:flex-row md:gap-12">
          {/* LEFT */}
          <div style={{ flex: '1 1 auto', minWidth: '100%' }} className="md:min-w-0 md:basis-[48%]">
            <h2
              style={{
                fontSize: 'clamp(24px, 5vw, 30px)',
                fontWeight: 800,
                color: '#021c39',
                marginBottom: 16,
              }}
            >
              {heading}
            </h2>

            <div style={{ position: 'relative', paddingLeft: 'clamp(20px, 4vw, 32px)' }}>
              <span
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  fontSize: 'clamp(24px, 6vw, 36px)',
                  color: '#7dd5f5',
                }}
              >
                "
              </span>

              <p
                style={{
                  fontSize: 'clamp(13px, 2.5vw, 14.5px)',
                  lineHeight: 1.8,
                  color: '#233855',
                }}
              >
                {active.quote}
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div style={{ flex: '1 1 auto', textAlign: 'center', minWidth: '100%' }} className="md:min-w-0 md:basis-[42%]">
            <div
              style={{
                borderRadius: 28,
                border: '3px solid #b7ebff',
                padding: 10,
                background: '#fff',
                boxShadow: '0 16px 35px rgba(0,0,0,0.08)',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: 22,
                }}
              >
                <Image
                  src={resolveImageUrl(active.videoThumbnail)}
                  alt={active.name}
                  width={400}
                  height={260}
                  style={{
                    width: '100%',
                    height: 260,
                    objectFit: 'cover',
                  }}
                  unoptimized
                />

                {/* play */}
                <button
                  onClick={() => setOpenVideo(true)}
                  type="button"
                  style={{
                    position: 'absolute',
                    right: 22,
                    bottom: 22,
                    width: 58,
                    height: 58,
                    borderRadius: '50%',
                    border: 'none',
                    background: '#fff',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.18)',
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{
                      marginLeft: 3,
                      width: 0,
                      height: 0,
                      borderTop: '10px solid transparent',
                      borderBottom: '10px solid transparent',
                      borderLeft: '16px solid #ff7a2f',
                    }}
                  />
                </button>
              </div>
            </div>

            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#021c39' }}>
                {active.name}
              </div>
              {active.website && (
                <a
                  href={`https://${active.website}`}
                  target="_blank"
                  style={{ fontSize: 13, color: '#00a0e3' }}
                >
                  {active.website}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* AVATARS */}
        <div
          style={{
            marginTop: 'clamp(32px, 5vw, 56px)',
            padding: 'clamp(16px, 3vw, 24px) clamp(20px, 4vw, 36px)',
            borderRadius: 36,
            background:
              'linear-gradient(90deg, rgba(224,246,255,0.95), rgba(235,250,255,0.95))',
            display: 'flex',
            justifyContent: 'center',
            gap: 'clamp(32px, 5vw, 64px)',
            overflowX: 'auto',
            flexWrap: 'wrap',
          }}
        >
          {items.map((t, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={t.id ?? `${t.name}-${idx}`}
                onClick={() => setActiveIndex(idx)}
                type="button"
                style={{
                  background: 'transparent',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  border: 'none',
                  cursor: 'pointer',
                  opacity: active ? 1 : 0.6,
                }}
              >
                <div
                  style={{
                    width: 'clamp(64px, 10vw, 86px)',
                    height: 'clamp(64px, 10vw, 86px)',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    marginBottom: 8,
                    border: active ? '4px solid #00b5e9' : '3px solid #d7f4ff',
                  }}
                >
                  <Image
                    src={resolveImageUrl(t.avatar)}
                    alt={t.name}
                    width={86}
                    height={86}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    unoptimized
                  />
                </div>
                <div style={{ fontSize: 'clamp(10px, 2vw, 12px)', fontWeight: 700 }}>{t.name}</div>
                <div style={{ fontSize: 'clamp(9px, 1.8vw, 11px)', color: '#00a0e3' }}>{t.title}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* FULLSCREEN VIDEO MODAL */}
     {openVideo && (
  <div
    onClick={() => setOpenVideo(false)}
    style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.85)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 900,
        aspectRatio: '16 / 9',
        background: '#000',
        borderRadius: 12,
        overflow: 'hidden',
      }}
    >
      <iframe
        src={active.videoUrl}
        title={active.name}
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
        }}
      />
    </div>
  </div>
)}

    </div>
  );
};

export default DoctorTestimonials;
