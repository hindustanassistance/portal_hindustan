import React, { useEffect, useState } from 'react';
import { websiteApi, endpoints, CRM_API_BASE } from '../api/client';

function resolveLogoUrl(url) {
  if (!url) return '';
  if (/^https?:\/\//i.test(url) || url.startsWith('data:')) return url;
  return `${CRM_API_BASE}/${String(url).replace(/^\/+/, '')}`;
}

function mapClientItem(client) {
  const name = client?.name || client?.title || 'Partner';
  const logoSrc = resolveLogoUrl(
    client?.logo_url || client?.logo || client?.image_url || client?.image
  );
  const websiteUrl = client?.website_url || client?.website || client?.url || '';

  return {
    id: client?.id || name,
    name,
    logoSrc,
    websiteUrl,
  };
}

function MarqueeRow({ items, direction = 'left', duration = '16s' }) {
  if (!items || items.length === 0) return null;

  // Ensure enough items so the scrolling track never leaves a blank gap on wide screens
  const minBaseCount = 8;
  const repeatFactor = Math.max(1, Math.ceil(minBaseCount / items.length));
  const halfTrack = Array.from({ length: repeatFactor }, () => items).flat();
  const trackItems = [...halfTrack, ...halfTrack];

  const trackClass = direction === 'right' ? 'hra-marquee-right' : 'hra-marquee-left';

  return (
    <div className="hra-marquee-row">
      <div className={`hra-marquee-track ${trackClass}`} style={{ animationDuration: duration }}>
        {trackItems.map((item, idx) => {
          const inner = item.logoSrc ? (
            <img
              src={item.logoSrc}
              alt={item.name}
              title={item.name}
              style={{
                maxHeight: '58px',
                maxWidth: '165px',
                width: 'auto',
                height: 'auto',
                objectFit: 'contain',
              }}
            />
          ) : (
            <span style={{ fontWeight: 700, fontSize: '15px', color: '#111827', textAlign: 'center' }}>
              {item.name}
            </span>
          );

          return (
            <div key={`${item.id}-${idx}`} aria-label={item.name} className="hra-marquee-card">
              {item.websiteUrl ? (
                <a
                  href={item.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    height: '100%',
                  }}
                >
                  {inner}
                </a>
              ) : (
                inner
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function MarqueeClients() {
  const [rows, setRows] = useState({ row1: [], row2: [], row3: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);

    websiteApi
      .get(endpoints.ourClients())
      .then((res) => {
        if (!active) return;
        const payload = res.data;
        const rowsObj = payload?.rows;

        const r1Raw = Array.isArray(rowsObj?.row_1) ? rowsObj.row_1 : [];
        const r2Raw = Array.isArray(rowsObj?.row_2) ? rowsObj.row_2 : [];
        const r3Raw = Array.isArray(rowsObj?.row_3) ? rowsObj.row_3 : [];

        if (r1Raw.length || r2Raw.length || r3Raw.length) {
          setRows({
            row1: r1Raw.map(mapClientItem),
            row2: r2Raw.map(mapClientItem),
            row3: r3Raw.map(mapClientItem),
          });
          setLoading(false);
          return;
        }

        const flatList = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.data)
            ? payload.data
            : Array.isArray(payload?.clients)
              ? payload.clients
              : Array.isArray(payload?.results)
                ? payload.results
                : [];

        const mapped = flatList.map(mapClientItem);
        if (mapped.length === 0) {
          setRows({ row1: [], row2: [], row3: [] });
          setLoading(false);
          return;
        }

        if (mapped.length <= 4) {
          setRows({ row1: mapped, row2: [], row3: [] });
        } else if (mapped.length <= 8) {
          const mid = Math.ceil(mapped.length / 2);
          setRows({ row1: mapped.slice(0, mid), row2: mapped.slice(mid), row3: [] });
        } else {
          const chunk = Math.ceil(mapped.length / 3);
          setRows({
            row1: mapped.slice(0, chunk),
            row2: mapped.slice(chunk, chunk * 2),
            row3: mapped.slice(chunk * 2),
          });
        }
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setRows({ row1: [], row2: [], row3: [] });
        setError(true);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const hasClients = rows.row1.length > 0 || rows.row2.length > 0 || rows.row3.length > 0;

  if (!loading && !hasClients && !error) {
    return null;
  }

  return (
    <section className="relative overflow-hidden py-14 sm:py-16 md:py-20 bg-gray-50 border-t border-gray-200">
      <style>{`
        @keyframes hraMarqueeLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes hraMarqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .hra-marquee-rows {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .hra-marquee-row {
          overflow: hidden;
          width: 100%;
          padding: 4px 0;
        }
        .hra-marquee-track {
          display: flex;
          align-items: center;
          width: max-content;
          gap: 14px;
          will-change: transform;
        }
        .hra-marquee-left {
          animation: hraMarqueeLeft 15s linear infinite;
        }
        .hra-marquee-right {
          animation: hraMarqueeRight 18s linear infinite;
        }
        .hra-marquee-row:hover .hra-marquee-track {
          animation-play-state: paused;
        }
        .hra-marquee-card {
          width: 156px;
          height: 82px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 14px;
          padding: 12px;
          box-shadow: 0 2px 10px rgba(15, 23, 42, 0.05);
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .hra-marquee-card:hover {
          transform: translateY(-2px);
          border-color: hsl(var(--primary));
          box-shadow: 0 8px 20px rgba(4, 75, 144, 0.12);
        }
        @media (min-width: 640px) {
          .hra-marquee-rows {
            gap: 18px;
          }
          .hra-marquee-track {
            gap: 18px;
          }
          .hra-marquee-card {
            width: 190px;
            height: 94px;
            border-radius: 16px;
            padding: 14px;
          }
        }
        @media (min-width: 1024px) {
          .hra-marquee-rows {
            gap: 22px;
          }
          .hra-marquee-track {
            gap: 22px;
          }
          .hra-marquee-card {
            width: 215px;
            height: 104px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .hra-marquee-left,
          .hra-marquee-right {
            animation: none;
          }
        }
      `}</style>

      {/* Header */}
      <div className="container mx-auto px-4 text-center mb-10 sm:mb-12">
        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
          VALUED PARTNERS
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
          Our Marquee <span className="text-destructive">Clients</span>
        </h2>
        <p className="text-sm sm:text-base text-gray-600 max-w-xl mx-auto mt-3 leading-relaxed">
          Powering the mobility ecosystem through strategic partnerships with India&apos;s leading brands.
        </p>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="container mx-auto px-4">
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className="hra-marquee-card animate-pulse"
                style={{ backgroundColor: '#f3f4f6' }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Error State (no static fallback) */}
      {!loading && error && (
        <p className="text-center text-sm text-gray-500 px-4">
          Unable to load clients right now.
        </p>
      )}

      {/* Dynamic API Marquee Rows */}
      {!loading && hasClients && (
        <div className="hra-marquee-rows">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 md:w-36 z-10"
            style={{ background: 'linear-gradient(to right, #f9fafb, transparent)' }}
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 md:w-36 z-10"
            style={{ background: 'linear-gradient(to left, #f9fafb, transparent)' }}
          />

          <MarqueeRow items={rows.row1} direction="left" duration="15s" />
          <MarqueeRow items={rows.row2} direction="right" duration="18s" />
          <MarqueeRow items={rows.row3} direction="left" duration="16s" />
        </div>
      )}
    </section>
  );
}
