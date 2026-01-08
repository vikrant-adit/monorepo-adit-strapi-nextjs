'use client';
import React from 'react';
import { useEditorGlow } from '@/hooks/useEditorGlow';

export interface VideoBlockProps {
  video?: {
    src?: string;
    title?: string;
    url?: string;
  };
  width?: number;
  height?: number;
  borderRadius?: number;
  margin?: number;
  autoplay?: boolean;
  controls?: boolean;
  loop?: boolean;
  muted?: boolean;
  isGlobal?: boolean;
  globalKey?: string;
}

const VideoBlock: React.FC<VideoBlockProps> = ({
  video = { src: '', title: '', url: '' },
  width = 800,
  height = 450,
  borderRadius = 12,
  margin = 0,
  autoplay = false,
  controls = true,
  loop = false,
  muted = false,
  isGlobal,
}) => {
  const { shouldGlow } = useEditorGlow(isGlobal);

  const videoSrc = video?.src || video?.url;

  if (!videoSrc) {
    return (
      <div className={shouldGlow ? 'editor-global-glow' : ''}>
        <div
          className="flex items-center justify-center  text-gray-500 w-full py-12 rounded-md border"
          style={{ borderRadius, margin }}
        >
          No video selected
        </div>
      </div>
    );
  }

  // Resolve video URL with base prefix if relative
  let resolvedSrc = videoSrc;
  if (
    videoSrc.startsWith('/') &&
    process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL_FOR_IMAGES
  ) {
    resolvedSrc = `${process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL_FOR_IMAGES}${videoSrc}`;
  }

  // Detect embeds
  const isYouTubeEmbed =
    resolvedSrc.includes('youtube.com') || resolvedSrc.includes('youtu.be');
  const isVimeoEmbed = resolvedSrc.includes('vimeo.com');

  return (
    <div className={shouldGlow ? 'editor-global-glow' : ''}>
      <div className="flex justify-center my-4" style={{ margin }}>
        {isYouTubeEmbed ? (
          <iframe
            width={width}
            height={height}
            src={resolvedSrc}
            title={video?.title || 'Video'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ borderRadius }}
          />
        ) : isVimeoEmbed ? (
          <iframe
            width={width}
            height={height}
            src={resolvedSrc}
            title={video?.title || 'Video'}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            style={{ borderRadius }}
          />
        ) : (
          <video
            width={width}
            height={height}
            controls={controls}
            loop={loop}
            muted={muted}
            autoPlay={autoplay}
            style={{ borderRadius, margin }}
            title={video?.title || 'Video'}
          >
            <source src={resolvedSrc} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
      </div>
    </div>
  );
};

export default VideoBlock;
