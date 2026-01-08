'use client';
import React, { useCallback,useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

// A React rendition of the AMP story that works inside the SPA without AMP.
// Auto-advances every 8 seconds and supports keyboard navigation.

type Slide = {
  bg: string;
  title?: string;
  subtitle?: string;
  cta?: { text: string; href: string };
};

const LOGO_URL =
  "https://stories.adit.com/integrating-advanced-optometry-software-into-your-practice/assets/3.png";

const SLIDE_DURATION_MS = 8000;

// Default static slides. These are used when no API source is provided.
const defaultSlides: Slide[] = [
  {
    bg: "https://stories.adit.com/integrating-advanced-optometry-software-into-your-practice/assets/2.jpeg",
    title:
      "Integrating Advanced \nOptometry Software Into Your Practice",
  },
  {
    bg: "https://stories.adit.com/integrating-advanced-optometry-software-into-your-practice/assets/4.jpeg",
    title: "Are you still managing appointments and forms manually?",
    subtitle:
      "As a modern optometry provider, integrating the best optometry software into your practice is no longer optional, it's essential.",
  },
  {
    bg: "https://stories.adit.com/integrating-advanced-optometry-software-into-your-practice/assets/5.jpeg",
    title: "Why your practice needs optometry software",
    subtitle:
      "From appointment scheduling and reminders to billing and patient forms, juggling these tasks manually is both time-consuming and error-prone. We’ve got you!",
  },
  {
    bg: "https://stories.adit.com/integrating-advanced-optometry-software-into-your-practice/assets/6.jpeg",
    title: "What makes Adit the best optometry software?",
    subtitle:
      "Unlike generic systems that require clunky integrations, Adit is purpose-built to serve eye care practices. Here’s why it ranks among the best optometry software options available.",
  },
  {
    bg: "https://stories.adit.com/integrating-advanced-optometry-software-into-your-practice/assets/7.jpeg",
    title: "Adit is the best optometry software",
    subtitle:
      "Because it simplifies every aspect of running a practice, from online scheduling and digital forms to 2-way texting, call tracking, and payment collection. It integrates seamlessly with your existing EHR.",
  },
  {
    bg: "https://stories.adit.com/integrating-advanced-optometry-software-into-your-practice/assets/8.jpeg",
    title: "Ready to future-proof your practice?",
    subtitle: "",
    cta: {
      text: "Read More",
      href: "https://adit.com/the-future-of-eye-care-integrating-advanced-optometry-software-into-your-practice?utm_source=google_organic&utm_medium=organic&utm_campaign=stories",
    },
  },
];

function useInterval(callback: () => void, delay: number | null) {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null) return;
    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}

// Parse AMP Story HTML into Slide[]
function parseAmpStoryToSlides(ampHtml: string): Slide[] {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(ampHtml, "text/html");

    const pages = Array.from(doc.querySelectorAll("amp-story-page"));
    const slides: Slide[] = [];

    for (const page of pages) {
      // Find background image from fill layer first
      const bgImg =
        page.querySelector('amp-story-grid-layer[template="fill"] amp-img') ||
        page.querySelector("amp-img");
      const bg = bgImg?.getAttribute("src") || "";

      // Title from first h1/h2
      const titleEl = page.querySelector("h1, h2");
      const title = titleEl?.textContent?.replace(/\s+/g, " ").trim();

      // Subtitle from h3
      const subtitleEl = page.querySelector("h3");
      const subtitle = subtitleEl?.textContent
        ?.replace(/\s+/g, " ")
        .trim();

      // CTA from first anchor if present
      const aEl = page.querySelector("a[href]") as HTMLAnchorElement | null;
      const ctaHref = aEl?.getAttribute("href") || undefined;
      let ctaText = aEl?.textContent?.trim();

      if (!ctaText) {
        // Some AMP slides use the heading text as CTA text with empty <a>
        ctaText = subtitle || title || undefined;
      }

      const slide: Slide = {
        bg,
        title: title || undefined,
        subtitle: subtitle || undefined,
      };

      if (ctaHref && ctaText) {
        slide.cta = { text: ctaText, href: ctaHref };
      }

      // Accept slides that at least have a background image
      if (slide.bg) slides.push(slide);
    }

    return slides.length ? slides : defaultSlides;
  } catch (e) {
    console.error("Failed to parse AMP story HTML", e);
    return defaultSlides;
  }
}

const WebStory: React.FC = () => {
  const [slides, setSlides] = useState<Slide[]>(defaultSlides);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchParams] = useSearchParams();

  const total = slides.length;

    const goTo = useCallback(
    (i: number) => setIndex(((i % total) + total) % total),
    [total]
  );
const next = useCallback(() => {
    goTo(index + 1);
  }, [goTo, index]);

  const prev = useCallback(() => {
    goTo(index - 1);
  }, [goTo, index]);
  useInterval(() => {
    if (!paused) next();
  }, SLIDE_DURATION_MS);

  // Keyboard navigation
 useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") next();
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") prev();
      if (e.key === " ") setPaused((p) => !p);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const progressPct = useMemo(
    () => ((index + 1) / total) * 100,
    [index, total]
  );

  const slide = slides[index];

  // Optional: Fetch AMP HTML from API via ?source= URL
  useEffect(() => {
    const source = searchParams.get("source");
    if (!source) return; // keep static slides

    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(source, { credentials: "include" });
        const contentType = res.headers.get("content-type") || "";

        let ampHtml = "";
        if (contentType.includes("application/json")) {
          const json = await res.json();
          ampHtml = json?.body?.en || json?.en || json?.body || "";
        } else {
          // Could be raw AMP HTML string or JSON string
          const text = await res.text();
          try {
            const json = JSON.parse(text);
            ampHtml = json?.body?.en || json?.en || json?.body || text;
          } catch {
            ampHtml = text;
          }
        }

        if (!ampHtml) throw new Error("Empty AMP HTML from API");
        const parsed = parseAmpStoryToSlides(ampHtml);
        if (!cancelled) {
          setSlides(parsed);
          setIndex(0);
        }
      } catch (err) {
        console.error(err);
        if (!cancelled) setError(err?.message || "Failed to load story");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [searchParams]);

  return (
    <div
      className="ws-root"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Static styles (unchanged) */}
      <style>{`
        .ws-root {
    position: relative;
    width: 100%;
    height: 100vh;
    overflow: hidden;
    background: #ffffffff;
    color: #092a3d;
    font-family: Poppins, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, 'Helvetica Neue', Arial, Noto Sans, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
    display: flex;
    justify-content: center;
}
.ws-stage {
    position: absolute;
    inset: 0;
    display: grid;
    /* CHANGE: Center the slide item */
    place-items: center; 
}
.ws-slide {
    position: relative;
    /* CHANGE: Set a max-width for "story" format and ensure it's 100% of the available width up to the max-width */
    width: 100%; 
    max-width: 480px; /* Adjust this value as needed, 480px is a common mobile/story max-width */
    height: 100%;
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    transition: background-image 300ms ease-in-out;
}
.ws-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: clamp(16px, 4vw, 40px);
    background: linear-gradient(180deg, rgba(0,0,0,0.05) 20%, rgba(0,0,0,0.35) 70%, rgba(0,0,0,0.55) 100%);
}
.ws-logo {
    position: absolute;
    top: clamp(12px, 3vh, 32px);
    left: clamp(12px, 6vw, 48px);
    width: min(160px, 24vw);
    height: auto;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.4));
}
.ws-title {
    color: #092a3d;
    background: rgba(255,255,255,0.95);
    border-radius: 8px;
    padding: clamp(10px, 2vw, 16px);
    font-weight: 700;
    font-size: clamp(22px, 3.5vw, 36px);
    line-height: 1.25;
    max-width: 980px;
    margin-bottom: 10px;
    word-break: break-word;
    white-space: pre-wrap;
}
.ws-title b { color: #25a8e0; }
.ws-subtitle {
    color: #092a3d;
    background: rgba(255,255,255,0.95);
    border-radius: 8px;
    padding: clamp(8px, 2vw, 14px);
    font-weight: 500;
    font-size: clamp(16px, 2.2vw, 24px);
    line-height: 1.4;
    max-width: 980px;
    margin-bottom: 14px;
}
.ws-cta {
    align-self: center;
    background: #f28820;
    color: #fff;
    border: none;
    padding: 12px 18px;
    border-radius: 6px;
    font-weight: 600;
    font-size: clamp(14px, 2vw, 18px);
    cursor: pointer;
    text-decoration: none;
    transition: transform 120ms ease, box-shadow 120ms ease;
    box-shadow: 0 6px 14px rgba(242,136,32,0.35);
}
.ws-cta:hover { transform: translateY(-1px); }
.ws-cta:active { transform: translateY(0); }

.ws-controls {
    position: absolute;
    inset: 0;
    display: flex;
}
.ws-hotspot {
    flex: 1;
}
.ws-hotspot.left { cursor: w-resize; }
.ws-hotspot.right { cursor: e-resize; }

.ws-progress {
    /* To keep the progress bar aligned with the slide, you may want to change its positioning, 
       but for a full-width bar at the top, we'll keep it as is. */
    position: absolute;
    top: 0;
    left: 0;
    height: 4px;
    width: 100%;
    background: rgba(255,255,255,0.25);
}
.ws-progress > span {
    display: block;
    height: 100%;
    width: 0;
    background: #25a8e0;
    transition: width 400ms linear;
}
.ws-footer {
    /* To keep the footer relative to the slide, you might need to adjust its parent/positioning. 
       Keeping it relative to the root for now. */
    position: absolute;
    bottom: 10px;
    right: 12px;
    color: rgba(255,255,255,0.85);
    font-size: 12px;
    user-select: none;
}
.ws-pause {
    position: absolute;
    top: 8px;
    right: 8px;
    color: #fff;
    background: rgba(0,0,0,0.45);
    border-radius: 14px;
    padding: 6px 10px;
    font-size: 12px;
}
      `}</style>

      <div className="ws-stage" role="region" aria-roledescription="carousel" aria-label="Web Story">
        <div
          className="ws-slide"
          style={{ backgroundImage: `url(${slide.bg})` }}
          aria-live="polite"
        >
          <img className="ws-logo" src={LOGO_URL} alt="Adit Logo" loading="eager" />
          <div className="ws-overlay">
            {slide.title && (
              <h2 className="ws-title">{slide.title}</h2>
            )}
            {slide.subtitle && slide.subtitle.trim().length > 0 && (
              <p className="ws-subtitle">{slide.subtitle}</p>
            )}
            {slide.cta && (
              <a
                className="ws-cta"
                href={slide.cta.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {slide.cta.text}
              </a>
            )}
          </div>

          {/* Click/Touch hotspots for prev/next */}
          <div className="ws-controls">
            <div className="ws-hotspot left" onClick={prev} aria-label="Previous slide" />
            <div className="ws-hotspot right" onClick={next} aria-label="Next slide" />
          </div>
        </div>
      </div>

      <div className="ws-progress" aria-hidden>
        <span style={{ width: `${progressPct}%` }} />
      </div>

      <div className="ws-footer">
        {loading ? "Loading..." : error ? `Error: ${error}` : `${index + 1} / ${total}`}
      </div>
      {paused && <div className="ws-pause">Paused</div>}
    </div>
  );
};

export default WebStory;
