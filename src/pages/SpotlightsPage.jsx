import React, { useState } from 'react';
import { Play } from 'lucide-react';
import Head from '../components/Head';
import AppDownloadSection from '../components/AppDownloadSection';
import SpotlightVideoModal from '../components/SpotlightVideoModal';
import SpotlightAutoVideo from '../components/SpotlightAutoVideo';
import useSpotlights from '../hooks/useSpotlights';

export default function SpotlightsPage() {
  const [activeVideo, setActiveVideo] = useState(null);
  const { spotlights, featured: heroSpotlight, loading, error } = useSpotlights();

  return (
    <>
      <Head
        title="Spotlights | Hindustan Assistance"
        description="Explore stories, innovation, and the people behind Hindustan Assistance's 24/7 roadside assistance across India."
      />
      <style>{`
        .hra-spotlights-hero {
          position: relative;
          width: 100%;
          height: 360px;
          overflow: hidden;
          background-color: #0b1220;
        }
        @media (min-width: 768px) {
          .hra-spotlights-hero {
            height: 440px;
          }
        }
        @media (min-width: 1024px) {
          .hra-spotlights-hero {
            height: 500px;
          }
        }
        .hra-spotlights-page-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }
        @media (min-width: 640px) {
          .hra-spotlights-page-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .hra-spotlights-page-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .hra-card-media {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          background-color: #111827;
          overflow: hidden;
        }
        .hra-card-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }
        .hra-spotlight-card:hover .hra-card-media img {
          transform: scale(1.05);
        }
      `}</style>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Spotlight Banner */}
        {heroSpotlight && (
          <section className="hra-spotlights-hero">
            <SpotlightAutoVideo
              item={heroSpotlight}
              style={{ objectPosition: 'center', opacity: 0.78 }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(90deg, rgba(6, 15, 34, 0.9) 0%, rgba(6, 15, 34, 0.65) 55%, rgba(6, 15, 34, 0.3) 100%)',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div className="container mx-auto px-4">
                <div style={{ maxWidth: '640px' }}>
                  <span className="inline-block bg-destructive text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded mb-3">
                    {heroSpotlight.category}
                  </span>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold" style={{ color: '#ffffff' }}>
                    {heroSpotlight.title}
                  </h1>
                  {heroSpotlight.description && (
                    <p
                      className="mt-3 text-sm sm:text-base leading-relaxed"
                      style={{ color: '#e5e7eb' }}
                    >
                      {heroSpotlight.description}
                    </p>
                  )}
                  <button
                    onClick={() => setActiveVideo(heroSpotlight)}
                    className="mt-6 inline-flex items-center gap-2.5 bg-primary hover:bg-destructive text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-colors"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Watch Now</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* More Spotlights Grid */}
        <section className="py-14 sm:py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                More <span className="text-destructive">Spotlights</span>
              </h2>
              <p className="mt-2 text-sm sm:text-base text-gray-600 max-w-xl mx-auto">
                Explore the stories, innovation, and people behind Hindustan Assistance
              </p>
            </div>

            {loading && (
              <div className="hra-spotlights-page-grid">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
                    <div className="hra-card-media animate-pulse" style={{ backgroundColor: '#e5e7eb' }} />
                    <div className="p-5 space-y-3">
                      <div className="h-3 w-28 bg-gray-200 rounded animate-pulse" />
                      <div className="h-5 w-4/5 bg-gray-200 rounded animate-pulse" />
                      <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && error && (
              <p className="text-center text-sm text-gray-500 py-10">
                Unable to load spotlight videos right now.
              </p>
            )}

            {!loading && !error && spotlights.length === 0 && (
              <p className="text-center text-sm text-gray-500 py-10">
                No spotlight videos available right now.
              </p>
            )}

            {!loading && !error && spotlights.length > 0 && (
              <div className="hra-spotlights-page-grid">
                {spotlights.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setActiveVideo(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && setActiveVideo(item)}
                    className="hra-spotlight-card bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col"
                  >
                    <div className="hra-card-media">
                      <SpotlightAutoVideo item={item} />
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          backgroundColor: 'rgba(0,0,0,0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <div
                          style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '9999px',
                            backgroundColor: 'hsl(var(--destructive))',
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </div>
                      </div>
                      {item.duration && (
                        <span
                          style={{
                            position: 'absolute',
                            bottom: '10px',
                            right: '10px',
                            backgroundColor: 'rgba(0,0,0,0.75)',
                            color: '#ffffff',
                            fontSize: '11px',
                            fontWeight: 600,
                            padding: '2px 8px',
                            borderRadius: '4px',
                          }}
                        >
                          {item.duration}
                        </span>
                      )}
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <p className="text-xs font-bold uppercase tracking-wider text-primary mb-2">
                        {item.category}
                      </p>
                      <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-destructive transition-colors leading-snug mb-2">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3 mt-auto">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <AppDownloadSection />
      </div>

      {/* Big-Screen Modal */}
      <SpotlightVideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
