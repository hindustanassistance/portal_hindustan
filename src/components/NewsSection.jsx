import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { websiteApi, endpoints } from '../api/client';
import { formatDate } from '../utils/helpers';

export default function NewsSection() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);

    websiteApi
      .get(endpoints.news(), { params: { limit: 3, page: 1 } })
      .then((res) => {
        if (!active) return;
        const payload = res.data || {};
        const rows = Array.isArray(payload.data)
          ? payload.data
          : Array.isArray(payload.results)
            ? payload.results
            : Array.isArray(payload)
              ? payload
              : [];
        setItems(rows.slice(0, 3));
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

  if (!loading && items.length === 0 && !error) {
    return null;
  }

  return (
    <section className="py-14 sm:py-16 md:py-20 bg-white border-t border-gray-200">
      <style>{`
        .hra-news-header {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-bottom: 40px;
        }
        @media (min-width: 1024px) {
          .hra-news-header {
            flex-direction: row;
            align-items: flex-end;
            justify-content: space-between;
            gap: 40px;
          }
        }
        .hra-news-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 28px;
        }
        @media (min-width: 768px) {
          .hra-news-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 28px;
          }
        }
        .hra-news-thumb {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          border-radius: 16px;
          overflow: hidden;
          background-color: #f3f4f6;
          border: 1px solid #e5e7eb;
        }
        .hra-news-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.45s ease;
        }
        .hra-news-card:hover .hra-news-thumb img {
          transform: scale(1.05);
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="hra-news-header">
          <div style={{ maxWidth: '580px' }}>
            <span
              className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3"
              style={{ backgroundColor: '#eff6ff', color: '#044b90', border: '1px solid #bfdbfe' }}
            >
              BLOG &amp; NEWS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
              Latest articles and updates on{' '}
              <span className="text-destructive">Hindustan Assistance</span> Ecosystem
            </h2>
          </div>

          <div style={{ maxWidth: '420px' }}>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
              Explore expert insights, industry updates, and mobility trends designed to keep you informed, empowered,
              and confident in the future of roadside assistance.
            </p>
            <Link
              to="/news"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border border-gray-300 text-gray-800 hover:border-primary hover:bg-primary hover:text-white transition-all"
            >
              <span>View All News</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="hra-news-grid">
            {[1, 2, 3].map((n) => (
              <div key={n}>
                <div className="hra-news-thumb animate-pulse" />
                <div className="mt-4 h-3 w-32 bg-gray-200 rounded animate-pulse" />
                <div className="mt-3 h-5 w-full bg-gray-200 rounded animate-pulse" />
                <div className="mt-2 h-5 w-2/3 bg-gray-200 rounded animate-pulse" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <p className="text-center text-sm text-gray-500 py-8">
            Unable to load news updates right now.
          </p>
        )}

        {/* Dynamic News Cards */}
        {!loading && items.length > 0 && (
          <div className="hra-news-grid">
            {items.map((item, idx) => {
              const targetUrl =
                item.website_path ||
                item.seo_url ||
                (item.slug ? `/news/${item.slug}` : `/news/${item.id}`);
              const image =
                item.image_url || item.feature_image_url || item.banner_image_url || '/assets/images/about.webp';
              const dateLabel =
                item.published_date_formatted || formatDate(item.published_at || item.created_at) || '';
              const sourceLabel = item.source || item.category_name || item.category || 'HRA News';

              return (
                <Link key={item.id ?? idx} to={targetUrl} className="hra-news-card group block">
                  <div className="hra-news-thumb shadow-sm">
                    <img src={image} alt={item.title} />
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    <span className="text-destructive font-bold">&mdash;</span>
                    <span>{sourceLabel}</span>
                    {dateLabel && (
                      <>
                        <span>&bull;</span>
                        <span>{dateLabel}</span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-gray-900 group-hover:text-primary transition-colors leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-destructive transition-colors">
                    <span>Know More</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
