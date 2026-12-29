import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { websiteApi, endpoints } from '../api/client';
import { formatDate } from '../utils/helpers';

function stripHtml(html) {
  return String(html || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

export default function PressReleaseSection() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);

    websiteApi
      .get(endpoints.pressReleases(), { params: { limit: 3, page: 1 } })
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
    <section
      className="py-14 sm:py-16 md:py-20 border-t border-gray-200"
      style={{ backgroundColor: '#f8fafc' }}
    >
      <style>{`
        .hra-pr-header {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-bottom: 40px;
        }
        @media (min-width: 1024px) {
          .hra-pr-header {
            flex-direction: row;
            align-items: flex-end;
            justify-content: space-between;
            gap: 40px;
          }
        }
        .hra-pr-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 28px;
        }
        @media (min-width: 768px) {
          .hra-pr-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 28px;
          }
        }
        .hra-pr-card {
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .hra-pr-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(15, 23, 42, 0.08);
          border-color: #bfdbfe;
        }
        .hra-pr-thumb {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background-color: #f3f4f6;
          border-bottom: 1px solid #e5e7eb;
        }
        .hra-pr-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.45s ease;
        }
        .hra-pr-card:hover .hra-pr-thumb img {
          transform: scale(1.05);
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="hra-pr-header">
          <div style={{ maxWidth: '580px' }}>
            <span
              className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3"
              style={{ backgroundColor: '#fef2f2', color: '#e61e26', border: '1px solid #fecaca' }}
            >
              PRESS RELEASES
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
              Official announcements from{' '}
              <span className="text-primary">Hindustan Assistance</span>
            </h2>
          </div>

          <div style={{ maxWidth: '420px' }}>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
              Read official press releases, strategic partnerships, and major company milestones across India&apos;s
              roadside assistance network.
            </p>
            <Link
              to="/press-release"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border border-gray-300 text-gray-800 hover:border-primary hover:bg-primary hover:text-white transition-all"
            >
              <span>View All Press Releases</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="hra-pr-grid">
            {[1, 2, 3].map((n) => (
              <div key={n} className="hra-pr-card p-5">
                <div className="hra-pr-thumb animate-pulse rounded-xl" />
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
            Unable to load press releases right now.
          </p>
        )}

        {/* Dynamic Press Release Cards */}
        {!loading && items.length > 0 && (
          <div className="hra-pr-grid">
            {items.map((item, idx) => {
              const targetUrl =
                item.website_path ||
                item.seo_url ||
                (item.slug ? `/press-release/${item.slug}` : `/press-release/${item.id}`);
              const image =
                item.image_url || item.feature_image_url || item.banner_image_url || '/assets/images/about.webp';
              const dateLabel =
                item.published_date_formatted || formatDate(item.published_at || item.created_at) || '';
              const summary = stripHtml(item.short_description || item.description || item.content || '');

              return (
                <Link key={item.id ?? idx} to={targetUrl} className="hra-pr-card group">
                  <div className="hra-pr-thumb">
                    <img src={image} alt={item.title} />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-2">
                        <Calendar className="w-3.5 h-3.5 text-destructive" />
                        <span>{dateLabel || 'Official Release'}</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                      {summary && (
                        <p className="mt-2 text-sm text-gray-600 line-clamp-2 leading-relaxed">{summary}</p>
                      )}
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-destructive transition-colors">
                      <span>Read Release</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
