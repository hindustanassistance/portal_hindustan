import React, { useEffect, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import Head from '../components/Head';
import { websiteApi, endpoints, CRM_API_BASE } from '../api/client';

function resolveImageUrl(url) {
  if (!url) return '';
  if (/^https?:\/\//i.test(url) || url.startsWith('/') || url.startsWith('data:')) return url;
  return `${CRM_API_BASE}/${String(url).replace(/^\/+/, '')}`;
}

export default function GalleryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);

    websiteApi
      .get(endpoints.gallery())
      .then((res) => {
        if (!active) return;
        const payload = res.data;
        const rawList = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.data)
            ? payload.data
            : Array.isArray(payload?.gallery)
              ? payload.gallery
              : Array.isArray(payload?.results)
                ? payload.results
                : [];

        const mapped = rawList
          .map((item, idx) => ({
            id: item?.id ?? `gallery-${idx}`,
            title: item?.title || item?.caption || 'Hindustan Assistance',
            category: item?.category || 'General',
            image: resolveImageUrl(item?.image_url || item?.image || item?.url),
          }))
          .filter((item) => item.image);

        setItems(mapped);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setItems([]);
        setError(true);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const categories = ['All', ...Array.from(new Set(items.map((i) => i.category).filter(Boolean)))];
  const filtered = activeCategory === 'All' ? items : items.filter((i) => i.category === activeCategory);

  return (
    <>
      <Head
        title="Gallery | Hindustan Assistance"
        description="Explore Hindustan Assistance's 24/7 towing fleet, service network, and team moments across India."
      />
      <style>{`
        .hra-gallery-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }
        @media (min-width: 640px) {
          .hra-gallery-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .hra-gallery-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .hra-gallery-media {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          background-color: #111827;
        }
        .hra-gallery-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.45s ease;
        }
        .hra-gallery-card:hover .hra-gallery-media img {
          transform: scale(1.06);
        }
      `}</style>

      <div className="min-h-screen bg-gray-50">
        {/* Banner */}
        <section className="py-14 sm:py-16 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-2">
              OUR JOURNEY IN FRAMES
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold" style={{ color: '#ffffff' }}>
              Hindustan Assistance <span style={{ color: '#fca5a5' }}>Gallery</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base max-w-2xl mx-auto" style={{ color: '#dbeafe' }}>
              A glimpse into our 24/7 roadside recovery fleet, service partners, and team across India.
            </p>
          </div>
        </section>

        {/* Filter Tabs + Grid */}
        <section className="py-12 sm:py-16">
          <div className="container mx-auto px-4">
            {loading && (
              <div className="hra-gallery-grid">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
                    <div className="hra-gallery-media animate-pulse" style={{ backgroundColor: '#e5e7eb' }} />
                    <div className="p-4 flex justify-between gap-2">
                      <div className="h-4 w-2/3 bg-gray-200 rounded animate-pulse" />
                      <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && error && (
              <p className="text-center text-sm text-gray-500 py-12">
                Unable to load gallery images right now.
              </p>
            )}

            {!loading && !error && items.length === 0 && (
              <p className="text-center text-sm text-gray-500 py-12">
                No gallery images available right now.
              </p>
            )}

            {!loading && !error && items.length > 0 && (
              <>
                {/* Category Filter Pills */}
                <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
                  {categories.map((cat) => {
                    const isActive = activeCategory === cat;
                    return (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className="rounded-full text-xs sm:text-sm font-semibold transition-all"
                        style={{
                          padding: '8px 18px',
                          backgroundColor: isActive ? 'hsl(var(--primary))' : '#ffffff',
                          color: isActive ? '#ffffff' : '#374151',
                          border: isActive ? '1px solid hsl(var(--primary))' : '1px solid #e5e7eb',
                          boxShadow: isActive ? '0 4px 12px rgba(4, 75, 144, 0.2)' : 'none',
                        }}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {/* Gallery Grid */}
                <div className="hra-gallery-grid">
                  {filtered.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedImage(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && setSelectedImage(item)}
                      className="hra-gallery-card bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group"
                    >
                      <div className="hra-gallery-media">
                        <img src={item.image} alt={item.title} />
                        <div
                          className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundColor: 'rgba(0, 0, 0, 0.35)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <div
                            style={{
                              width: '46px',
                              height: '46px',
                              borderRadius: '9999px',
                              backgroundColor: 'rgba(255,255,255,0.92)',
                              color: '#111827',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <ZoomIn className="w-5 h-5" />
                          </div>
                        </div>
                      </div>
                      <div className="p-4 flex items-center justify-between gap-2">
                        <h3 className="text-sm sm:text-base font-semibold text-gray-900 truncate">{item.title}</h3>
                        <span className="text-xs font-semibold text-primary shrink-0">{item.category}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </div>

      {/* Big-Screen Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '1000px',
              width: '94vw',
              backgroundColor: '#111827',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6)',
            }}
          >
            <button
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                width: '38px',
                height: '38px',
                borderRadius: '9999px',
                backgroundColor: 'hsl(var(--destructive))',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                cursor: 'pointer',
              }}
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              style={{ width: '100%', maxHeight: '78vh', objectFit: 'contain', backgroundColor: '#000' }}
            />
            <div style={{ padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#ffffff', fontWeight: 700, fontSize: '16px' }}>{selectedImage.title}</span>
              <span style={{ color: '#93c5fd', fontSize: '12px', fontWeight: 600 }}>{selectedImage.category}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
