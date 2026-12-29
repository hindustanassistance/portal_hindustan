import React from 'react';
import { BatteryCharging, Car, KeyRound, MapPin, ShieldCheck, Smartphone, Star, Truck, Wrench } from 'lucide-react';

const CUSTOMER_APP_URL = 'https://play.google.com/store/apps/details?id=com.hindustanassistance.hindustan_rsa';
const APP_STORE_URL = 'https://www.apple.com/in/app-store/';
const QR_IMG_URL = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=6&data=${encodeURIComponent(CUSTOMER_APP_URL)}`;

export function PhoneMockupPreview() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div
        style={{
          width: '268px',
          borderRadius: '36px',
          padding: '10px',
          background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
          boxShadow: '0 28px 55px rgba(15, 23, 42, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.12) inset',
        }}
      >
        <div
          style={{
            backgroundColor: '#f8fafc',
            borderRadius: '28px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          {/* Top App Header */}
          <div
            style={{
              background: 'linear-gradient(135deg, #044b90 0%, #0f172a 100%)',
              color: '#ffffff',
              padding: '0 16px 16px',
            }}
          >
            <div
              style={{
                width: '86px',
                height: '16px',
                backgroundColor: '#0f172a',
                borderRadius: '0 0 12px 12px',
                margin: '0 auto',
              }}
            />
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: '10px',
              }}
            >
              <div>
                <div style={{ fontSize: '10px', color: '#93c5fd', fontWeight: 700, letterSpacing: '0.06em' }}>
                  HINDUSTAN ASSISTANCE
                </div>
                <div style={{ fontSize: '15px', fontWeight: 800, marginTop: '2px' }}>24×7 RSA Support</div>
              </div>
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(255,255,255,0.16)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ShieldCheck className="w-4 h-4 text-white" />
              </div>
            </div>

            {/* Live Status Strip */}
            <div
              style={{
                marginTop: '12px',
                padding: '8px 10px',
                borderRadius: '12px',
                backgroundColor: 'rgba(255,255,255,0.12)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '11px',
              }}
            >
              <MapPin className="w-3.5 h-3.5" style={{ color: '#4ade80', flexShrink: 0 }} />
              <span style={{ fontWeight: 600 }}>Nearest Partner · 18 mins ETA</span>
            </div>
          </div>

          {/* App Body */}
          <div style={{ padding: '14px' }}>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#475569',
                marginBottom: '10px',
                letterSpacing: '0.04em',
              }}
            >
              INSTANT SERVICES
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {[
                { label: 'Flatbed Towing', icon: Truck, bg: '#eff6ff', color: '#044b90' },
                { label: 'Battery Jump', icon: BatteryCharging, bg: '#fef2f2', color: '#e61e26' },
                { label: 'On-Site Repair', icon: Wrench, bg: '#fffbeb', color: '#d97706' },
                { label: 'Key Lockout', icon: KeyRound, bg: '#f0fdf4', color: '#15803d' },
              ].map((svc) => {
                const SvcIcon = svc.icon;
                return (
                  <div
                    key={svc.label}
                    style={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '10px 8px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '9px',
                        backgroundColor: svc.bg,
                        color: svc.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 6px',
                      }}
                    >
                      <SvcIcon className="w-4 h-4" />
                    </div>
                    <div style={{ fontSize: '11px', fontWeight: 700, color: '#0f172a' }}>{svc.label}</div>
                  </div>
                );
              })}
            </div>

            {/* Active Plan Card */}
            <div
              style={{
                marginTop: '10px',
                padding: '10px 12px',
                borderRadius: '12px',
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Car className="w-4 h-4" style={{ color: '#044b90' }} />
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 800, color: '#0f172a' }}>RSA Membership</div>
                  <div style={{ fontSize: '10px', color: '#64748b' }}>Pan-India · Cashless</div>
                </div>
              </div>
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 800,
                  color: '#15803d',
                  backgroundColor: '#dcfce7',
                  padding: '3px 8px',
                  borderRadius: '9999px',
                }}
              >
                ACTIVE
              </span>
            </div>

            {/* Mockup CTA */}
            <div
              style={{
                marginTop: '12px',
                padding: '10px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #e61e26 0%, #b91c1c 100%)',
                color: '#ffffff',
                textAlign: 'center',
                fontSize: '12px',
                fontWeight: 800,
                letterSpacing: '0.03em',
              }}
            >
              Request Emergency Help
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          marginTop: '14px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '6px 14px',
          borderRadius: '9999px',
          backgroundColor: '#ffffff',
          border: '1px solid #e2e8f0',
          boxShadow: '0 6px 18px rgba(15, 23, 42, 0.08)',
          fontSize: '12px',
          fontWeight: 700,
          color: '#0f172a',
        }}
      >
        <Star className="w-3.5 h-3.5" style={{ color: '#f59e0b', fill: '#f59e0b' }} />
        <span>4.8 Rated · Pan-India 24×7 RSA</span>
      </div>
    </div>
  );
}

export default function AppDownloadSection() {
  const [qrFallback, setQrFallback] = React.useState(false);

  return (
    <section
      className="py-14 sm:py-16 md:py-20 border-t border-gray-200"
      style={{ background: 'linear-gradient(135deg, #f0f6ff 0%, #ffffff 55%, #fff5f5 100%)' }}
    >
      <style>{`
        .hra-app-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 36px;
          align-items: center;
          max-width: 1120px;
          margin: 0 auto;
        }
        @media (min-width: 1024px) {
          .hra-app-grid {
            grid-template-columns: 0.92fr 1.28fr;
            gap: 52px;
          }
        }
        .hra-app-showcase {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 28px 20px;
          border-radius: 28px;
          background: radial-gradient(circle at 50% 45%, rgba(4, 75, 144, 0.12) 0%, rgba(230, 30, 38, 0.06) 55%, transparent 78%);
        }
        .hra-phone-frame {
          width: 268px;
          border-radius: 36px;
          padding: 10px;
          background: linear-gradient(145deg, #1e293b 0%, #0f172a 100%);
          box-shadow: 0 28px 55px rgba(15, 23, 42, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.12) inset;
          transition: transform 0.35s ease;
        }
        .hra-app-showcase:hover .hra-phone-frame {
          transform: translateY(-5px);
        }
        .hra-phone-screen {
          background-color: #f8fafc;
          border-radius: 28px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .hra-phone-notch {
          width: 86px;
          height: 16px;
          background-color: #0f172a;
          border-radius: 0 0 12px 12px;
          margin: 0 auto;
        }
        .hra-app-pill {
          margin-top: 14px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: 9999px;
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08);
          font-size: 12px;
          font-weight: 700;
          color: #0f172a;
        }
        .hra-app-content {
          text-align: center;
        }
        @media (min-width: 1024px) {
          .hra-app-content {
            text-align: left;
          }
        }
        .hra-store-row {
          margin-top: 26px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 14px;
        }
        @media (min-width: 1024px) {
          .hra-store-row {
            justify-content: flex-start;
          }
        }
        .hra-store-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background-color: #0f172a;
          color: #ffffff;
          padding: 12px 20px;
          border-radius: 14px;
          border: 1px solid #1e293b;
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.16);
          text-decoration: none;
          transition: transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
          min-width: 185px;
        }
        .hra-store-btn:hover {
          background-color: #044b90;
          border-color: #044b90;
          transform: translateY(-2px);
          box-shadow: 0 14px 28px rgba(4, 75, 144, 0.28);
          color: #ffffff;
        }
        .hra-store-sub {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #cbd5e1;
          line-height: 1.1;
        }
        .hra-store-title {
          font-size: 16px;
          font-weight: 800;
          color: #ffffff;
          line-height: 1.25;
        }
        .hra-qr-card {
          margin-top: 26px;
          padding: 18px 20px;
          border-radius: 18px;
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          box-shadow: 0 10px 28px rgba(15, 23, 42, 0.06);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 18px;
        }
        @media (min-width: 640px) {
          .hra-qr-card {
            flex-direction: row;
            text-align: left;
          }
        }
        .hra-qr-box {
          width: 96px;
          height: 96px;
          padding: 6px;
          border-radius: 14px;
          background-color: #ffffff;
          border: 2px solid #044b90;
          box-shadow: 0 4px 12px rgba(4, 75, 144, 0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
      `}</style>

      <div className="container mx-auto px-4">
        <div className="hra-app-grid">
          {/* Left Phone Mockup Showcase */}
          <div className="hra-app-showcase">
            <PhoneMockupPreview />
          </div>

          {/* Right App Info & Store Badges */}
          <div className="hra-app-content">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3"
              style={{ backgroundColor: '#eff6ff', color: '#044b90', border: '1px solid #bfdbfe' }}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>24/7 ROADSIDE SUPPORT IN YOUR POCKET</span>
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
              Download <span className="text-destructive">Hindustan Assistance</span> App
            </h2>

            <p className="mt-4 text-sm sm:text-base text-gray-600 leading-relaxed">
              Stay just a click away from hassle-free vehicle services. Easily book and track your roadside assistance
              requests online with our all-in-one app, designed to meet all your automotive needs efficiently.
              Experience seamless assistance whenever you need it and enjoy a smooth, stress-free journey every time!
            </p>

            {/* Store Buttons */}
            <div className="hra-store-row">
              <a
                href={CUSTOMER_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hra-store-btn"
              >
                <svg viewBox="0 0 24 24" style={{ width: '26px', height: '26px', flexShrink: 0 }}>
                  <path fill="#4285F4" d="M3.6 2.3C3.2 2.7 3 3.3 3 4.1v15.8c0 .8.2 1.4.6 1.8l.1.1 8.8-8.8v-.2L3.7 2.2l-.1.1z" />
                  <path fill="#FBBC05" d="M15.4 14.2l-2.9-2.9v-.2l2.9-2.9.1.1 3.5 2c1 .6 1 1.5 0 2.1l-3.5 2-.1-.2z" />
                  <path fill="#EA4335" d="M15.5 14.3L12.5 11.3 3.7 20.1c.3.3.9.4 1.5 0l10.3-5.8z" />
                  <path fill="#34A853" d="M15.5 8.3L5.2 2.5C4.6 2.1 4 2.2 3.7 2.5l8.8 8.8 3-3z" />
                </svg>
                <div style={{ textAlign: 'left' }}>
                  <div className="hra-store-sub">GET IT ON</div>
                  <div className="hra-store-title">Google Play</div>
                </div>
              </a>

              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hra-store-btn"
              >
                <svg viewBox="0 0 24 24" style={{ width: '26px', height: '26px', flexShrink: 0, color: '#ffffff' }} fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.05.62-2.71 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.07-.52 2.71-1.3z" />
                </svg>
                <div style={{ textAlign: 'left' }}>
                  <div className="hra-store-sub">Download on the</div>
                  <div className="hra-store-title">App Store</div>
                </div>
              </a>
            </div>

            {/* Scannable QR Code Card */}
            <div className="hra-qr-card">
              <div className="hra-qr-box">
                {!qrFallback ? (
                  <img
                    src={QR_IMG_URL}
                    alt="Scan QR code to download Hindustan Assistance App"
                    onError={() => setQrFallback(true)}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '8px', display: 'block' }}
                  />
                ) : (
                  <svg viewBox="0 0 100 100" style={{ width: '78px', height: '78px', color: '#0f172a' }} fill="currentColor">
                    <rect x="6" y="6" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                    <rect x="14" y="14" width="12" height="12" rx="1" />
                    <rect x="66" y="6" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                    <rect x="74" y="14" width="12" height="12" rx="1" />
                    <rect x="6" y="66" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                    <rect x="14" y="74" width="12" height="12" rx="1" />
                    <rect x="42" y="10" width="6" height="6" />
                    <rect x="52" y="10" width="6" height="6" />
                    <rect x="42" y="22" width="16" height="6" />
                    <rect x="10" y="42" width="6" height="16" />
                    <rect x="22" y="42" width="12" height="6" />
                    <rect x="42" y="42" width="16" height="16" rx="2" fill="#e61e26" />
                    <rect x="66" y="42" width="10" height="6" />
                    <rect x="82" y="42" width="10" height="10" />
                    <rect x="66" y="54" width="12" height="6" />
                    <rect x="42" y="66" width="6" height="12" />
                    <rect x="54" y="66" width="12" height="6" />
                    <rect x="72" y="66" width="10" height="10" />
                    <rect x="42" y="84" width="18" height="8" />
                    <rect x="68" y="84" width="10" height="8" />
                    <rect x="84" y="80" width="10" height="12" />
                  </svg>
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                  <span
                    className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: '#fef2f2', color: '#e61e26', fontSize: '10px' }}
                  >
                    INSTANT DOWNLOAD
                  </span>
                  <span
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ color: '#044b90', fontSize: '11px' }}
                  >
                    ANDROID &amp; iOS
                  </span>
                </div>
                <p className="text-sm font-extrabold uppercase tracking-wide text-gray-900">
                  SCAN QR CODE TO DOWNLOAD
                </p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                  Point your phone camera at the QR code to install the Hindustan Assistance App and get instant 24×7
                  roadside help anywhere in India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
