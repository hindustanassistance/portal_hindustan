import React from 'react';
import { Link } from 'react-router-dom';
import {
  Truck,
  Clock,
  Users,
  Star,
  Shield,
  Zap,
  Wrench,
  Car,
  ArrowRight,
  Download,
  PhoneCall,
  MapPin,
  Fuel,
  KeyRound,
  CheckCircle2,
  Navigation,
} from 'lucide-react';
import { Card, CardContent, Button, Skeleton } from '../components/ui';
import { PhoneMockupPreview } from '../components/AppDownloadSection';
import Head from '../components/Head';
import CtaSection from '../components/CtaSection';
import NewsSection from '../components/NewsSection';
import PressReleaseSection from '../components/PressReleaseSection';
import BlogSection from '../components/BlogSection';
import { useTestimonials } from '../hooks/useTestimonials';
import { websiteApi, endpoints } from '../api/client';

const SERVICE_ICONS = [Truck, Shield, Zap];

const STAT_THEMES = [
  { bg: 'linear-gradient(135deg, #eff6ff, #dbeafe)', color: '#1d4ed8', border: '#bfdbfe' },
  { bg: 'linear-gradient(135deg, #fef2f2, #fee2e2)', color: '#dc2626', border: '#fecaca' },
  { bg: 'linear-gradient(135deg, #fffbeb, #fef3c7)', color: '#d97706', border: '#fde68a' },
  { bg: 'linear-gradient(135deg, #ecfdf5, #d1fae5)', color: '#059669', border: '#a7f3d0' },
];

const BREAKDOWN_TYPES = [
  { label: 'Flatbed Towing', icon: Truck, color: '#2563eb', bg: '#eff6ff' },
  { label: 'Battery Jumpstart', icon: Zap, color: '#d97706', bg: '#fffbeb' },
  { label: 'On-Site Repair', icon: Wrench, color: '#dc2626', bg: '#fef2f2' },
  { label: 'Fuel Delivery', icon: Fuel, color: '#059669', bg: '#ecfdf5' },
  { label: 'Key Lockout', icon: KeyRound, color: '#7c3aed', bg: '#f5f3ff' },
  { label: 'EV Assistance', icon: Car, color: '#0891b2', bg: '#ecfeff' },
];

const STEPS = [
  {
    step: '01',
    title: 'Request Help 24×7',
    desc: 'Call our toll-free helpline 1800 212 1833 or book your RSA request online in seconds.',
    color: '#dc2626',
    bg: '#fef2f2',
    icon: PhoneCall,
  },
  {
    step: '02',
    title: 'Nearest Unit Dispatched',
    desc: 'Our GPS system assigns the closest verified mechanic or flatbed tow truck from our Pan-India partner network.',
    color: '#044b90',
    bg: '#eff6ff',
    icon: Navigation,
  },
  {
    step: '03',
    title: 'Back on the Road',
    desc: 'Quick on-site fix or damage-free towing to the nearest authorized workshop — stress-free.',
    color: '#059669',
    bg: '#ecfdf5',
    icon: CheckCircle2,
  },
];

const Home = () => {
  const { testimonials, loading: testimonialsLoading, error: testimonialsError } = useTestimonials();
  const [services, setServices] = React.useState([]);
  const [servicesLoading, setServicesLoading] = React.useState(true);
  const [servicesError, setServicesError] = React.useState(null);
  const [networkStats, setNetworkStats] = React.useState({
    loading: true,
    partners: 0,
    cities: 0,
    states: 0,
    categories: 0,
  });

  React.useEffect(() => {
    let active = true;
    Promise.allSettled([
      websiteApi.get(endpoints.providers()),
      websiteApi.get(endpoints.serviceCategories()),
    ]).then(([provRes, catRes]) => {
      if (!active) return;

      let partners = 0;
      let cities = 0;
      let states = 0;
      if (provRes.status === 'fulfilled') {
        const payload = provRes.value.data;
        const rows = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload?.providers)
            ? payload.providers
            : Array.isArray(payload?.results)
              ? payload.results
              : Array.isArray(payload)
                ? payload
                : [];
        const meta = payload?.meta || {};
        partners = Number(meta.total_providers ?? meta.total ?? payload?.total ?? rows.length) || rows.length;
        cities =
          Number(meta.total_cities) ||
          new Set(rows.map((r) => r.city?.title || r.city?.name || r.city_name || (typeof r.city === 'string' ? r.city : '')).filter(Boolean)).size;
        states =
          Number(meta.total_states) ||
          new Set(rows.map((r) => r.state?.title || r.state?.name || r.state_name || (typeof r.state === 'string' ? r.state : '')).filter(Boolean)).size;
      }

      let categories = 0;
      if (catRes.status === 'fulfilled') {
        const cPayload = catRes.value.data;
        const cRows = Array.isArray(cPayload?.data)
          ? cPayload.data
          : Array.isArray(cPayload)
            ? cPayload
            : [];
        categories = cRows.length;
      }

      setNetworkStats({
        loading: false,
        partners,
        cities,
        states,
        categories,
      });
    });

    return () => {
      active = false;
    };
  }, []);

  React.useEffect(() => {
    let active = true;
    setServicesLoading(true);
    setServicesError(null);
    websiteApi
      .get(endpoints.services())
      .then((res) => {
        if (!active) return;
        const payload = res.data;
        const rows = Array.isArray(payload) ? payload : payload?.data ?? payload?.results ?? [];
        setServices(
          rows.slice(0, 3).map((item, idx) => {
            const id = item._id ?? item.id ?? `service-${idx}`;
            const title = item.serviceName ?? item.title ?? item.name ?? 'Service';
            const slug = item.slug ?? title.toLowerCase().replace(/\s+/g, '-');
            return {
              id,
              slug,
              title,
              description: item.description ?? item.summary ?? '',
              image: item.image_url ?? item.image ?? item.imageUrl ?? '/assets/images/about.webp',
            };
          })
        );
      })
      .catch((err) => {
        console.error('Error fetching services:', err);
        if (active) {
          setServicesError(err);
          setServices([]);
        }
      })
      .finally(() => {
        if (active) setServicesLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const stats = [
    {
      number: networkStats.loading ? '...' : `${networkStats.cities}`,
      label: 'Active Cities Across India',
      icon: <MapPin className="w-6 h-6" />,
    },
    {
      number: networkStats.loading ? '...' : `${networkStats.partners}`,
      label: 'Authorised Service Partners',
      icon: <Truck className="w-6 h-6" />,
    },
    {
      number: networkStats.loading ? '...' : `${networkStats.states}`,
      label: 'States Covered Pan-India',
      icon: <Clock className="w-6 h-6" />,
    },
    {
      number: networkStats.loading ? '...' : `${networkStats.categories}`,
      label: 'Roadside Service Categories',
      icon: <Star className="w-6 h-6" />,
    },
  ];

  return (
    <>
      <Head
        title="24/7 Roadside Assistance & Towing Service in India"
        description="Know more about 24/7 roadside assistance and towing facilities in India. Visit the Hindustan Roadside Assistance website for more details on the premium plans and services we offer to make your journey safer and more accessible."
        keywords="Towing and RSA services, Emergency RSA, 24/7 Roadside Assistance, Vehicle breakdown, Battery jumpstart, 24 hours towing service, EV towing services, premium car jumpstart service"
      />
      <style>{`
        @keyframes hraFloatSlow {
          0%, 100% { transform: translateY(0px) rotate(6deg); }
          50% { transform: translateY(-10px) rotate(4deg); }
        }
        @keyframes hraFloatGentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes hraPulseDot {
          0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(34, 197, 94, 0); }
          100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
        }
        @keyframes hraSlideIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hra-hero-modern {
          background:
            radial-gradient(circle at 85% 20%, rgba(230, 30, 38, 0.22) 0%, transparent 42%),
            radial-gradient(circle at 12% 85%, rgba(245, 158, 11, 0.14) 0%, transparent 38%),
            linear-gradient(135deg, #071426 0%, #0b2545 55%, #0f172a 100%);
        }
        .hra-hero-anim {
          animation: hraSlideIn 0.7s ease-out both;
        }
        .hra-float-card {
          animation: hraFloatSlow 5.5s ease-in-out infinite;
          transition: transform 0.4s ease;
        }
        .hra-float-card:hover {
          animation-play-state: paused;
          transform: translateY(-6px) rotate(2deg);
        }
        .hra-float-badge {
          animation: hraFloatGentle 4s ease-in-out infinite;
        }
        .hra-live-dot {
          width: 9px;
          height: 9px;
          border-radius: 9999px;
          background-color: #22c55e;
          animation: hraPulseDot 2s infinite;
          display: inline-block;
        }
        .hra-breakdown-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }
        @media (min-width: 640px) {
          .hra-breakdown-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .hra-breakdown-grid {
            grid-template-columns: repeat(6, 1fr);
          }
        }
        .hra-breakdown-pill {
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .hra-breakdown-pill:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(15, 23, 42, 0.08);
          border-color: #044b90;
        }
        .hra-steps-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }
        @media (min-width: 768px) {
          .hra-steps-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .hra-stat-card, .hra-testimonial-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .hra-stat-card:hover, .hra-testimonial-card:hover {
          transform: translateY(-5px);
        }
        @media (prefers-reduced-motion: reduce) {
          .hra-float-badge, .hra-live-dot, .hra-hero-anim {
            animation: none;
          }
        }
      `}</style>

      <div className="min-h-screen bg-gray-50">
        {/* Modern Automotive Hero Section */}
        <section className="relative overflow-hidden hra-hero-modern py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Copy */}
              <div className="space-y-6 hra-hero-anim">
                <div
                  className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider"
                  style={{
                    backgroundColor: 'rgba(230, 30, 38, 0.16)',
                    border: '1px solid rgba(230, 30, 38, 0.45)',
                    color: '#fecaca',
                  }}
                >
                  <span className="hra-live-dot" />
                  <span>24×7 Pan-India Emergency Roadside Assistance</span>
                </div>

                <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-tight">
                  Stuck on the Road? <br />
                  <span style={{ color: '#fbbf24' }}>Help Reaches Fast.</span>
                </h1>

                <p className="text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: '#cbd5e1' }}>
                  Damage-free flatbed towing, on-site car &amp; bike repair, EV breakdown support, battery jumpstart, and
                  emergency fuel delivery — anywhere across India, day or night.
                </p>

                {/* Primary CTAs */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '8px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px' }}>
                    <Link
                      to="/rsa-calculator"
                      className="rounded-full text-base font-bold text-white shadow-xl transition-all transform hover:scale-105 inline-flex items-center gap-2.5"
                      style={{
                        background: 'linear-gradient(135deg, #e61e26 0%, #f59e0b 100%)',
                        padding: '13px 26px',
                      }}
                    >
                      <span>Book Emergency RSA</span>
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                    <Link
                      to="/plans"
                      className="rounded-full text-base font-bold text-white shadow-xl transition-all transform hover:scale-105 inline-flex items-center gap-2.5"
                      style={{
                        background: 'linear-gradient(135deg, #044b90 0%, #1d4ed8 100%)',
                        border: '1px solid rgba(147, 197, 253, 0.35)',
                        padding: '13px 26px',
                      }}
                    >
                      <Shield className="w-5 h-5" />
                      <span>Purchase RSA</span>
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px' }}>
                    <a
                      href="tel:18002121833"
                      className="rounded-full text-sm sm:text-base font-semibold text-white transition-all inline-flex items-center gap-2 hover:bg-white/20"
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(255, 255, 255, 0.25)',
                        padding: '11px 22px',
                      }}
                    >
                      <PhoneCall className="w-4 h-4" style={{ color: '#fbbf24' }} />
                      <span>1800 212 1833</span>
                    </a>
                    <a
                      href="tel:9512245678"
                      className="rounded-full text-sm sm:text-base font-semibold text-white transition-all inline-flex items-center gap-2 hover:bg-white/20"
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(255, 255, 255, 0.25)',
                        padding: '11px 22px',
                      }}
                    >
                      <PhoneCall className="w-4 h-4" style={{ color: '#34d399' }} />
                      <span>9512245678</span>
                    </a>
                  </div>
                </div>

                {/* Compact Dynamic Trust Strip */}
                <div
                  className="pt-4 grid grid-cols-3 gap-4 max-w-md"
                  style={{ borderTop: '1px solid rgba(255, 255, 255, 0.14)' }}
                >
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold text-white">
                      {networkStats.loading ? '...' : networkStats.partners}
                    </div>
                    <div className="text-xs" style={{ color: '#94a3b8' }}>Service Partners</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold" style={{ color: '#fbbf24' }}>
                      {networkStats.loading ? '...' : networkStats.cities}
                    </div>
                    <div className="text-xs" style={{ color: '#94a3b8' }}>Active Cities</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold text-white">
                      {networkStats.loading ? '...' : networkStats.states}
                    </div>
                    <div className="text-xs" style={{ color: '#94a3b8' }}>States Covered</div>
                  </div>
                </div>
              </div>

              {/* Right Animated 6-Box RSA Card (Restored) */}
              <div className="relative">
                <div className="relative z-10">
                  <div className="hra-float-card bg-white rounded-3xl p-4 shadow-2xl max-w-sm mx-auto">
                    <div className="bg-gray-100 rounded-2xl p-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-blue-100 p-4 rounded-xl text-center">
                          <Wrench className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                          <p className="text-xs font-medium text-gray-800">Repair</p>
                        </div>
                        <div className="bg-green-100 p-4 rounded-xl text-center">
                          <Truck className="w-8 h-8 text-green-600 mx-auto mb-2" />
                          <p className="text-xs font-medium text-gray-800">Towing</p>
                        </div>
                        <div className="bg-purple-100 p-4 rounded-xl text-center">
                          <Shield className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                          <p className="text-xs font-medium text-gray-800">Service</p>
                        </div>
                        <div className="bg-red-100 p-4 rounded-xl text-center">
                          <Car className="w-8 h-8 text-red-600 mx-auto mb-2" />
                          <p className="text-xs font-medium text-gray-800">Inspect</p>
                        </div>
                        <div className="bg-yellow-100 p-4 rounded-xl text-center">
                          <Users className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                          <p className="text-xs font-medium text-gray-800">Expert</p>
                        </div>
                        <div className="bg-indigo-100 p-4 rounded-xl text-center">
                          <Zap className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                          <p className="text-xs font-medium text-gray-800">Fast</p>
                        </div>
                      </div>
                      <Link
                        to="/rsa-calculator"
                        className="mt-4 block bg-destructive text-white text-center py-2.5 rounded-xl text-sm font-medium hover:bg-red-700 transition-colors"
                      >
                        Book RSA
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="hidden sm:block absolute bottom-0 right-0 transform translate-x-4 hra-float-badge">
                  <div className="relative">
                    <div className="bg-white rounded-full p-8 shadow-xl">
                      <div className="w-24 h-24 bg-destructive rounded-full flex items-center justify-center">
                        <Wrench className="w-12 h-12 text-white" />
                      </div>
                    </div>
                    <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gray-800 rounded-full shadow-lg" />
                  </div>
                </div>
                <div className="absolute top-10 left-10 w-4 h-4 bg-white rounded-full opacity-60" />
                <div className="absolute top-32 left-4 w-2 h-2 bg-white rounded-full opacity-40" />
                <div className="absolute bottom-32 left-8 w-3 h-3 bg-white rounded-full opacity-50" />
                <div className="absolute top-20 right-20 w-6 h-6 bg-white rounded-full opacity-30" />
                <div className="absolute top-16 right-32 transform rotate-45">
                  <div className="w-8 h-8 bg-white rounded-sm shadow-lg flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-gray-600" />
                  </div>
                </div>
                <svg className="absolute top-20 right-16 w-32 h-32 opacity-30" viewBox="0 0 100 100">
                  <path d="M20,20 Q50,50 80,20" stroke="white" strokeWidth="2" strokeDasharray="5,5" fill="none" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Breakdown Coverage Strip */}
        <section className="py-10 bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="hra-breakdown-grid">
              {BREAKDOWN_TYPES.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    to="/services"
                    className="hra-breakdown-pill flex flex-col items-center justify-center p-4 rounded-2xl border border-gray-200 bg-white text-center"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-2.5"
                      style={{ backgroundColor: item.bg, color: item.color }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-gray-800">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works in 3 Steps */}
        <section className="py-14 md:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                SIMPLE &amp; FAST PROCESS
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mt-2">
                How <span className="text-destructive">Roadside Rescue</span> Works
              </h2>
            </div>

            <div className="hra-steps-grid">
              {STEPS.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.step}
                    className="hra-stat-card bg-white rounded-2xl p-7 border border-gray-200 shadow-sm relative"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: s.bg, color: s.color }}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-3xl font-black text-gray-200">{s.step}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Trusted by Thousands Stats */}
        <section className="py-12 md:py-16 bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-destructive">
                NATIONWIDE NETWORK
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mt-2 mb-3">
                Trusted by <span className="text-primary">Thousands</span>
              </h2>
              <p className="text-gray-600 text-base sm:text-lg">
                Our commitment to rapid roadside excellence speaks for itself
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              {stats.map((item, idx) => {
                const theme = STAT_THEMES[idx % STAT_THEMES.length];
                return (
                  <div
                    key={idx}
                    className="hra-stat-card text-center bg-gray-50 rounded-2xl p-6 border border-gray-200 hover:shadow-lg"
                  >
                    <div
                      className="p-4 rounded-2xl mb-4 mx-auto w-fit"
                      style={{
                        background: theme.bg,
                        color: theme.color,
                        border: `1px solid ${theme.border}`,
                      }}
                    >
                      {item.icon}
                    </div>
                    <div className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-1">{item.number}</div>
                    <div className="text-sm sm:text-base font-medium text-gray-600">{item.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          className="py-12 md:py-20"
          style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #eff6ff 55%, #fef2f2 100%)' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div
                  className="w-12 h-1 rounded-full"
                  style={{ background: 'linear-gradient(90deg, #044b90, #f59e0b)' }}
                />
                <span className="text-primary font-bold tracking-wider text-xs sm:text-sm">OUR SERVICES</span>
                <div
                  className="w-12 h-1 rounded-full"
                  style={{ background: 'linear-gradient(90deg, #f59e0b, #e61e26)' }}
                />
              </div>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Professional <span className="text-destructive">Roadside Solutions</span>
              </h2>
              <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
                From emergency towing and jumpstarts to on-site repairs, we keep you moving safely 24/7.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {servicesLoading ? (
                [0, 1, 2].map((idx) => (
                  <div key={idx} className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100">
                    <Skeleton className="w-full h-48" />
                    <div className="p-6 space-y-3">
                      <Skeleton className="h-6 w-2/3" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-5/6" />
                      <Skeleton className="h-5 w-28 mt-2" />
                    </div>
                  </div>
                ))
              ) : services.length > 0 ? (
                services.map((item, idx) => {
                  const IconComp = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                  return (
                    <Link
                      key={item.id || idx}
                      to={`/${encodeURIComponent(item.slug)}`}
                      className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-blue-200 block transform hover:-translate-y-1"
                    >
                      <div className="relative overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                          onError={(ev) => {
                            ev.currentTarget.onerror = null;
                            ev.currentTarget.src = '/assets/images/about.webp';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div
                          className="absolute bottom-4 left-4 text-white p-2 rounded-xl"
                          style={{ backgroundColor: 'rgba(230, 30, 38, 0.9)' }}
                        >
                          <IconComp className="w-6 h-6" />
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 mb-4 line-clamp-3">{item.description}</p>
                        <span className="text-primary font-semibold flex items-center space-x-2 group-hover:translate-x-2 transition-transform">
                          <span>Learn More</span>
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </Link>
                  );
                })
              ) : (
                <div className="md:col-span-3 text-center py-8 text-gray-500">
                  {servicesError ? 'Unable to load services right now.' : 'No services available.'}
                </div>
              )}
            </div>
            <div className="text-center mt-12">
              <Link
                to="/services"
                className="inline-flex items-center space-x-2 bg-destructive text-white px-8 py-3.5 rounded-full font-semibold shadow-lg hover:bg-red-700 transition-all transform hover:scale-105"
              >
                <span>View All Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-12 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                CUSTOMER STORIES
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
                What people say <span className="text-destructive">about us</span>
              </h2>
              <p className="text-gray-600">
                Read what our satisfied customers have to say about our towing &amp; RSA services.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonialsLoading ? (
                [0, 1, 2].map((idx) => (
                  <Card key={idx} className="bg-white shadow-lg">
                    <CardContent className="p-6 space-y-4">
                      <Skeleton className="h-5 w-28" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-5/6" />
                      <Skeleton className="h-4 w-2/3" />
                      <Skeleton className="h-5 w-32 mt-2" />
                    </CardContent>
                  </Card>
                ))
              ) : testimonials.length > 0 ? (
                testimonials.map((item, idx) => (
                  <Card
                    key={item.id || idx}
                    className="hra-testimonial-card bg-white shadow-lg border border-gray-100 border-t-4 border-t-primary"
                  >
                    <CardContent className="p-6">
                      <div className="flex mb-4">
                        {[...Array(item.rating || 5)].map((_, u) => (
                          <Star key={u} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-gray-600 mb-4 italic">&ldquo;{item.text}&rdquo;</p>
                      <div className="flex items-center gap-3">
                        {item.image_url && (
                          <img
                            src={item.image_url}
                            alt={item.name}
                            className="w-10 h-10 rounded-full object-cover shrink-0"
                          />
                        )}
                        <div>
                          <div className="font-semibold text-gray-900">{item.name}</div>
                          {item.designation && <div className="text-xs text-gray-500 mt-0.5">{item.designation}</div>}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="md:col-span-3 text-center py-8 text-gray-500">
                  {testimonialsError?.response?.status === 401
                    ? 'Testimonials could not be loaded (401 Unauthorized — check VITE_WEBSITE_API_TOKEN in .env).'
                    : 'No testimonials available.'}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Mobile App Section */}
        <section
          className="py-12 md:py-20 border-t border-gray-200"
          style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  ROADSIDE ASSISTANCE APP
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold mt-2 mb-6 text-gray-900">
                  Download Our <span className="text-destructive">Mobile App</span>
                </h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Download our user-friendly app from the Google Play Store or App Store to explore and purchase plans
                  with ease. Experience roadside service convenience like never before with HRA.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.hindustanassistance.hindustan_rsa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl font-bold text-sm shadow-md transition-all"
                    style={{ backgroundColor: '#0f172a', color: '#ffffff' }}
                  >
                    <Download className="w-4 h-4" />
                    <span>Customer App</span>
                  </a>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.hindustanassistance.hindustan_drsa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl font-bold text-sm shadow-md transition-all"
                    style={{ backgroundColor: '#044b90', color: '#ffffff' }}
                  >
                    <Download className="w-4 h-4" />
                    <span>Provider App</span>
                  </a>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.hindustanassistance.hindustan_partners"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl font-bold text-sm shadow-md transition-all"
                    style={{ backgroundColor: '#e61e26', color: '#ffffff' }}
                  >
                    <Download className="w-4 h-4" />
                    <span>Agent App</span>
                  </a>
                </div>

                <div
                  style={{
                    marginTop: '24px',
                    padding: '14px 18px',
                    borderRadius: '16px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '16px',
                    maxWidth: '100%',
                  }}
                >
                  <div
                    style={{
                      width: '78px',
                      height: '78px',
                      padding: '4px',
                      borderRadius: '12px',
                      border: '2px solid #044b90',
                      backgroundColor: '#ffffff',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=6&data=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.hindustanassistance.hindustan_rsa"
                      alt="Scan QR to download Hindustan Assistance Customer App"
                      style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', borderRadius: '6px' }}
                    />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider" style={{ color: '#044b90' }}>
                      SCAN QR TO DOWNLOAD
                    </div>
                    <div className="text-xs sm:text-sm text-gray-600 mt-1">
                      Scan with your phone camera to install the Customer App instantly.
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center py-4">
                <PhoneMockupPreview />
              </div>
            </div>
          </div>
        </section>

        <CtaSection />
        <NewsSection />
        <PressReleaseSection />
        <BlogSection />
      </div>
    </>
  );
};

export default Home;
