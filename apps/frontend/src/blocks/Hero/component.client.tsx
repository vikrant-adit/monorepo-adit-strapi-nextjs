'use client';
import React, { useEffect, useRef, useState } from 'react';
import '../../styles/Hero.css'; // keep your existing styles

export interface TypedHeroProps {
  id?: string;
  heading?: string;
  lines?: string[]; // typed lines
  subtitle?: string;
  videoSrc?: string;
  buttonText?: string;
  buttonUrl?: string;
  typingSpeed?: number; // ms per char
  delayAfterTyping?: number; // ms between lines
  showStats?: boolean;
  showRatings?: boolean;
  // editable flag — builder may pass this when rendering inside the editor canvas
  editable?: boolean;
}

/**
 * TypedHero — client component that performs the typing animation and renders content.
 * It is purely driven by props, so the page-builder config controls editability.
 */
const TypedHero: React.FC<TypedHeroProps> = ({
  id,
  heading = 'All-in-one patient management software',
  lines = ['seamless workflows', 'faster practice growth', 'better patient care'],
  subtitle = 'Empowering healthcare practices to streamline operations, enhance access, and focus on patient care.',
  videoSrc = 'https://player.vimeo.com/video/1067218600?badge=0&autopause=0&player_id=0&app_id=58479',
  buttonText = 'Book a demo',
  buttonUrl = '#',
  typingSpeed = 80,
  delayAfterTyping = 1200,
  showStats = true,
  showRatings = true,
  editable = false,
}) => {
  const [currentLine, setCurrentLine] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    // clear any pending timers on re-run
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    if (!Array.isArray(lines) || lines.length === 0) {
      setDisplayedText('');
      return;
    }

    let i = 0;
    const text = lines[currentLine] ?? '';

    const typeNext = () => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i < text.length) {
        const t = window.setTimeout(typeNext, Math.max(10, typingSpeed));
        timersRef.current.push(t);
      } else {
        const t = window.setTimeout(() => {
          setDisplayedText('');
          setCurrentLine((p) => (p + 1) % lines.length);
        }, Math.max(100, delayAfterTyping));
        timersRef.current.push(t);
      }
    };

    // Start typing (small delay so updates are visible)
    const starter = window.setTimeout(typeNext, 120);
    timersRef.current.push(starter);

    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLine, typingSpeed, delayAfterTyping, JSON.stringify(lines)]); // re-run when lines change

  // defensive video src normalization: allow embed URLs or empty
  const safeVideoSrc = typeof videoSrc === 'string' && videoSrc.trim() ? videoSrc.trim() : '';

  return (
    <section id={id} className="hero">
      <h2>
        {heading}
        <br />
        <span className="typed-line leading-[2]">
          {lines && lines.length > 0 ? `for ${displayedText}` : null}
        </span>
      </h2>

      <p>{subtitle}</p>

      <div className="video-wrapper" aria-hidden={!safeVideoSrc}>
        {safeVideoSrc ? (
          <iframe
            src={safeVideoSrc}
            title="Hero Video"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div style={{ width: 720, maxWidth: 'calc(100% - 48px)', height: 400, borderRadius: 18, background: '#112' }} />
        )}
      </div>

      <div style={{ marginTop: 18, textAlign: 'center' }}>
        <a
          href={buttonUrl || '#'}
          className="book-btn"
          // in editable mode avoid navigation so editor doesn't navigate away
          onClick={(e) => {
            if (editable) {
              e.preventDefault();
            }
          }}
        >
          {buttonText}
        </a>
      </div>

     
    </section>
  );
};

export default TypedHero;
