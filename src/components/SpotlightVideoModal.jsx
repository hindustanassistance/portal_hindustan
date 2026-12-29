import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Pause, Play, X } from 'lucide-react';

function parseDurationToSeconds(dur = '03:00') {
  const parts = String(dur).split(':').map(Number);
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    return parts[0] * 60 + parts[1];
  }
  return 180;
}

function formatSeconds(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function SpotlightVideoModal({ video, onClose }) {
  const containerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const totalSeconds = parseDurationToSeconds(video?.duration);
  const hasRealVideo = Boolean(video?.videoUrl || video?.youtubeUrl);

  useEffect(() => {
    setIsPlaying(true);
    setElapsed(0);
  }, [video]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, [onClose]);

  useEffect(() => {
    if (!video || hasRealVideo || !isPlaying) return;
    const timer = setInterval(() => {
      setElapsed((prev) => (prev + 1 >= totalSeconds ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [video, hasRealVideo, isPlaying, totalSeconds]);

  if (!video) return null;

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  const progressPct = totalSeconds > 0 ? Math.min(100, (elapsed / totalSeconds) * 100) : 0;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(0, 0, 0, 0.92)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <style>{`
        @keyframes hraKenBurns {
          0% { transform: scale(1) translate3d(0, 0, 0); }
          50% { transform: scale(1.08) translate3d(-1.5%, -1%, 0); }
          100% { transform: scale(1) translate3d(0, 0, 0); }
        }
        .hra-video-modal-box {
          width: 94vw;
          max-width: 1160px;
          background-color: #0b0f19;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.14);
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.65);
        }
        .hra-video-stage {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          max-height: 78vh;
          background-color: #000000;
          overflow: hidden;
        }
        .hra-kenburns-active {
          animation: hraKenBurns 18s ease-in-out infinite;
        }
      `}</style>

      <div
        ref={containerRef}
        onClick={(e) => e.stopPropagation()}
        className="hra-video-modal-box"
      >
        {/* Video Stage */}
        <div className="hra-video-stage">
          {/* Top-right controls */}
          <div
            style={{
              position: 'absolute',
              top: '14px',
              right: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              zIndex: 20,
            }}
          >
            <button
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(0,0,0,0.72)',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              aria-label="Close video"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '9999px',
                backgroundColor: 'hsl(var(--destructive))',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {video.youtubeUrl ? (
            <iframe
              src={`${video.youtubeUrl}${video.youtubeUrl.includes('?') ? '&' : '?'}autoplay=1&rel=0`}
              title={video.title}
              style={{ width: '100%', height: '100%', border: 0 }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : video.videoUrl ? (
            <video
              src={video.videoUrl}
              poster={video.thumbnail}
              controls
              autoPlay
              playsInline
              style={{ width: '100%', height: '100%', objectFit: 'contain', backgroundColor: '#000' }}
            />
          ) : (
            <>
              <img
                src={video.thumbnail}
                alt={video.title}
                className={isPlaying ? 'hra-kenburns-active' : ''}
                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.78 }}
              />
              <div
                onClick={() => setIsPlaying((p) => !p)}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.25) 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '24px',
                  cursor: 'pointer',
                }}
              >
                {/* Center Play/Pause indicator */}
                {!isPlaying && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '74px',
                      height: '74px',
                      borderRadius: '9999px',
                      backgroundColor: 'hsl(var(--destructive))',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 12px 30px rgba(0,0,0,0.5)',
                    }}
                  >
                    <Play className="w-8 h-8 fill-current ml-1" />
                  </div>
                )}

                {/* Player Controls Bar */}
                <div onClick={(e) => e.stopPropagation()} style={{ width: '100%' }}>
                  <div
                    style={{
                      width: '100%',
                      height: '5px',
                      backgroundColor: 'rgba(255,255,255,0.25)',
                      borderRadius: '9999px',
                      overflow: 'hidden',
                      marginBottom: '12px',
                    }}
                  >
                    <div
                      style={{
                        width: `${progressPct}%`,
                        height: '100%',
                        backgroundColor: 'hsl(var(--destructive))',
                        transition: 'width 0.4s linear',
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#ffffff' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <button
                        onClick={() => setIsPlaying((p) => !p)}
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                        style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '9999px',
                          backgroundColor: 'rgba(255,255,255,0.16)',
                          color: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                      </button>
                      <span style={{ fontSize: '13px', fontWeight: 600 }}>
                        {formatSeconds(elapsed)} / {video.duration}
                      </span>
                    </div>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.12em',
                        color: '#93c5fd',
                      }}
                    >
                      {video.category}
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Info Bar */}
        <div
          style={{
            padding: '16px 22px',
            backgroundColor: '#111827',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div>
            <h3 style={{ color: '#ffffff', fontWeight: 700, fontSize: '18px', margin: 0 }}>
              {video.title}
            </h3>
            <p style={{ color: '#9ca3af', fontSize: '13px', marginTop: '4px' }}>
              {video.description}
            </p>
          </div>
          <span
            style={{
              backgroundColor: 'hsl(var(--primary))',
              color: '#ffffff',
              fontSize: '11px',
              fontWeight: 700,
              padding: '5px 10px',
              borderRadius: '6px',
              flexShrink: 0,
            }}
          >
            {video.duration}
          </span>
        </div>
      </div>
    </div>
  );
}
