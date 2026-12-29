import React from 'react';

function getYoutubeLoopEmbedUrl(embedUrl) {
  if (!embedUrl) return '';
  const match = embedUrl.match(/youtube\.com\/embed\/([^?&/]+)/i);
  const videoId = match?.[1];
  if (!videoId) return embedUrl;
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&playsinline=1&rel=0&modestbranding=1`;
}

/**
 * Renders a silent, looping inline video preview (MP4/WebM or YouTube),
 * falling back to the thumbnail image when no video URL is present.
 */
export default function SpotlightAutoVideo({ item, style = {}, className = '' }) {
  if (!item) return null;

  const mediaStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    ...style,
  };

  if (item.videoUrl) {
    return (
      <video
        src={item.videoUrl}
        poster={item.thumbnail || undefined}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className={className}
        style={mediaStyle}
      />
    );
  }

  if (item.youtubeUrl) {
    return (
      <iframe
        src={getYoutubeLoopEmbedUrl(item.youtubeUrl)}
        title={item.title}
        className={className}
        style={{
          ...mediaStyle,
          border: 0,
          pointerEvents: 'none',
          transform: 'scale(1.12)',
        }}
        allow="autoplay; encrypted-media; picture-in-picture"
      />
    );
  }

  if (item.thumbnail) {
    return (
      <img
        src={item.thumbnail}
        alt={item.title}
        className={className}
        style={mediaStyle}
      />
    );
  }

  return null;
}
