import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import useSpotlights from '../hooks/useSpotlights';
import SpotlightVideoModal from './SpotlightVideoModal';
import SpotlightAutoVideo from './SpotlightAutoVideo';

export default function SpotlightsSection() {
  const [activeVideo, setActiveVideo] = useState(null);
  const { featured, sideItems, loading, error } = useSpotlights();

  if (!loading && !featured && !error) {
    return null;
  }

  return (
    <section className="py-14 sm:py-16 md:py-20 bg-white border-t border-gray-200">
      <style>{`
        .hra-spotlights-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 28px;
          align-items: start;
        }
        @media (min-width: 1024px) {
          .hra-spotlights-grid {
            grid-template-columns: 1.35fr 1fr;
            gap: 36px;
          }
        }
        .hra-featured-media {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: 16px;
          overflow: hidden;
          background-color: #111827;
          border: 1px solid #e5e7eb;
          box-shadow: 0 12px 30px rgba(15, 23, 42, 0.1);
          cursor: pointer;
        }
        .hra-featured-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }
        .hra-featured-media:hover img {
          transform: scale(1.04);
        }
        .hra-side-list {
          display: flex;
          flex-direction: column;
        }
        .hra-side-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 16px 0;
          border-bottom: 1px solid #e5e7eb;
          cursor: pointer;
        }
        .hra-side-item:first-child {
          padding-top: 0;
        }
        .hra-side-item:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        .hra-side-thumb {
          position: relative;
          width: 120px;
          height: 72px;
          flex-shrink: 0;
          border-radius: 10px;
          overflow: hidden;
          background-color: #111827;
          border: 1px solid #e5e7eb;
        }
        @media (min-width: 640px) {
          .hra-side-thumb {
            width: 136px;
            height: 80px;
          }
        }
        .hra-side-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.35s ease;
        }
        .hra-side-item:hover .hra-side-thumb img {
          transform: scale(1.06);
        }
      `}</style>

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Spot<span className="text-destructive">lights</span>
          </h2>
          <Link
            to="/spotlights"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-primary hover:text-destructive transition-colors"
          >
            <span>SEE ALL VIDEOS</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="hra-spotlights-grid">
            <div>
              <div className="hra-featured-media animate-pulse" style={{ backgroundColor: '#e5e7eb' }} />
              <div className="mt-4 h-6 w-32 bg-gray-200 rounded animate-pulse" />
              <div className="mt-3 h-7 w-3/4 bg-gray-200 rounded animate-pulse" />
            </div>
            <div className="hra-side-list">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="hra-side-item">
                  <div style={{ flex: 1 }}>
                    <div className="h-3 w-24 bg-gray-200 rounded animate-pulse mb-2" />
                    <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
                  </div>
                  <div className="hra-side-thumb animate-pulse" style={{ backgroundColor: '#e5e7eb' }} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <p className="text-center text-sm text-gray-500 py-8">
            Unable to load spotlight videos right now.
          </p>
        )}

        {/* Dynamic 2-column layout */}
        {!loading && featured && (
          <div className="hra-spotlights-grid">
            {/* Left Featured Spotlight */}
            <div>
              <div
                onClick={() => setActiveVideo(featured)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setActiveVideo(featured)}
                className="hra-featured-media"
              >
                {featured && <SpotlightAutoVideo item={featured} />}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0.18), transparent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '68px',
                      height: '68px',
                      borderRadius: '9999px',
                      backgroundColor: 'hsl(var(--destructive))',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.35)',
                    }}
                  >
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </div>
                </div>
                {featured.duration && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '12px',
                      right: '12px',
                      backgroundColor: 'rgba(0,0,0,0.75)',
                      color: '#ffffff',
                      fontSize: '12px',
                      fontWeight: 600,
                      padding: '4px 10px',
                      borderRadius: '6px',
                    }}
                  >
                    {featured.duration}
                  </span>
                )}
              </div>

              <div className="mt-4 sm:mt-5">
                <span className="inline-block bg-primary text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">
                  {featured.category}
                </span>
                <h3
                  onClick={() => setActiveVideo(featured)}
                  className="mt-3 text-xl sm:text-2xl font-bold text-gray-900 leading-snug cursor-pointer hover:text-primary transition-colors"
                >
                  {featured.title}
                </h3>
              </div>
            </div>

            {/* Right Side Video List */}
            <div className="hra-side-list">
              {sideItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveVideo(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setActiveVideo(item)}
                  className="hra-side-item group"
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
                      {item.category}
                    </p>
                    <h4 className="text-sm sm:text-base font-semibold text-gray-800 group-hover:text-destructive transition-colors leading-snug">
                      {item.title}
                    </h4>
                  </div>
                  <div className="hra-side-thumb">
                    {item.thumbnail && <img src={item.thumbnail} alt={item.title} />}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundColor: 'rgba(0,0,0,0.28)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '9999px',
                          backgroundColor: 'hsl(var(--destructive))',
                          color: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Big-Screen Spotlight Video Modal */}
      <SpotlightVideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
}
