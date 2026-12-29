import React from 'react';
import { Link } from 'react-router-dom';
import { APIProvider, Map, Marker, InfoWindow } from '@vis.gl/react-google-maps';
import {
  MapPin,
  Shield,
  Clock,
  Wrench,
  Search,
  CheckCircle2,
  Navigation,
  Truck,
  Zap,
  Award,
  ArrowRight,
  RotateCcw,
  Phone,
} from 'lucide-react';
import { websiteApi, endpoints } from '../api/client';
import Head from '../components/Head';

const DEFAULT_PROVIDERS = [
  {
    id: 'surat-hq',
    name: 'HRA Surat Central Hub',
    city: 'Surat',
    state: 'Gujarat',
    lat: 21.1702,
    lng: 72.8311,
    coverage: '45 km radius',
    responseTime: '20–30 mins',
    availability: '24/7 Active',
    services: ['Towing', 'Flatbed', 'On-site Repair', 'Battery Jumpstart', 'EV Support'],
  },
  {
    id: 'ahmedabad',
    name: 'HRA Ahmedabad Service Partner',
    city: 'Ahmedabad',
    state: 'Gujarat',
    lat: 23.0225,
    lng: 72.5714,
    coverage: '50 km radius',
    responseTime: '25–35 mins',
    availability: '24/7 Active',
    services: ['Towing', 'Flatbed', 'Tyre Repair', 'Battery Jumpstart', 'EV Support'],
  },
  {
    id: 'vadodara',
    name: 'HRA Vadodara Highway Unit',
    city: 'Vadodara',
    state: 'Gujarat',
    lat: 22.3072,
    lng: 73.1812,
    coverage: '40 km radius',
    responseTime: '25–35 mins',
    availability: '24/7 Active',
    services: ['Towing', 'On-site Repair', 'Fuel Delivery', 'Key Lockout'],
  },
  {
    id: 'rajkot',
    name: 'HRA Rajkot Assistance Hub',
    city: 'Rajkot',
    state: 'Gujarat',
    lat: 22.3039,
    lng: 70.8022,
    coverage: '40 km radius',
    responseTime: '30–40 mins',
    availability: '24/7 Active',
    services: ['Towing', 'Battery Jumpstart', 'Tyre Repair'],
  },
  {
    id: 'mumbai',
    name: 'HRA Mumbai Metro Partner',
    city: 'Mumbai',
    state: 'Maharashtra',
    lat: 19.076,
    lng: 72.8777,
    coverage: '50 km radius',
    responseTime: '25–40 mins',
    availability: '24/7 Active',
    services: ['Towing', 'Flatbed', 'EV Support', 'Battery Jumpstart', 'Key Lockout'],
  },
  {
    id: 'pune',
    name: 'HRA Pune Expressway Hub',
    city: 'Pune',
    state: 'Maharashtra',
    lat: 18.5204,
    lng: 73.8567,
    coverage: '45 km radius',
    responseTime: '25–35 mins',
    availability: '24/7 Active',
    services: ['Towing', 'Flatbed', 'On-site Repair', 'Tyre Repair'],
  },
  {
    id: 'nagpur',
    name: 'HRA Nagpur Central Unit',
    city: 'Nagpur',
    state: 'Maharashtra',
    lat: 21.1458,
    lng: 79.0882,
    coverage: '45 km radius',
    responseTime: '30–40 mins',
    availability: '24/7 Active',
    services: ['Towing', 'On-site Repair', 'Fuel Delivery'],
  },
  {
    id: 'delhi',
    name: 'HRA Delhi NCR Command Hub',
    city: 'New Delhi',
    state: 'Delhi NCR',
    lat: 28.6139,
    lng: 77.209,
    coverage: '55 km radius',
    responseTime: '25–35 mins',
    availability: '24/7 Active',
    services: ['Towing', 'Flatbed', 'EV Support', 'Battery Jumpstart', 'On-site Repair'],
  },
  {
    id: 'jaipur',
    name: 'HRA Jaipur Highway Partner',
    city: 'Jaipur',
    state: 'Rajasthan',
    lat: 26.9124,
    lng: 75.7873,
    coverage: '45 km radius',
    responseTime: '30–40 mins',
    availability: '24/7 Active',
    services: ['Towing', 'On-site Repair', 'Battery Jumpstart', 'Fuel Delivery'],
  },
  {
    id: 'udaipur',
    name: 'HRA Udaipur Assistance Unit',
    city: 'Udaipur',
    state: 'Rajasthan',
    lat: 24.5854,
    lng: 73.7125,
    coverage: '40 km radius',
    responseTime: '30–45 mins',
    availability: '24/7 Active',
    services: ['Towing', 'Tyre Repair', 'Battery Jumpstart'],
  },
  {
    id: 'bengaluru',
    name: 'HRA Bengaluru Tech Hub',
    city: 'Bengaluru',
    state: 'Karnataka',
    lat: 12.9716,
    lng: 77.5946,
    coverage: '50 km radius',
    responseTime: '25–40 mins',
    availability: '24/7 Active',
    services: ['Towing', 'Flatbed', 'EV Support', 'Battery Jumpstart', 'Key Lockout'],
  },
  {
    id: 'hyderabad',
    name: 'HRA Hyderabad Metro Hub',
    city: 'Hyderabad',
    state: 'Telangana',
    lat: 17.385,
    lng: 78.4867,
    coverage: '50 km radius',
    responseTime: '25–35 mins',
    availability: '24/7 Active',
    services: ['Towing', 'Flatbed', 'On-site Repair', 'EV Support'],
  },
  {
    id: 'chennai',
    name: 'HRA Chennai Coastal Hub',
    city: 'Chennai',
    state: 'Tamil Nadu',
    lat: 13.0827,
    lng: 80.2707,
    coverage: '45 km radius',
    responseTime: '30–40 mins',
    availability: '24/7 Active',
    services: ['Towing', 'Battery Jumpstart', 'Tyre Repair', 'On-site Repair'],
  },
  {
    id: 'kolkata',
    name: 'HRA Kolkata East Hub',
    city: 'Kolkata',
    state: 'West Bengal',
    lat: 22.5726,
    lng: 88.3639,
    coverage: '45 km radius',
    responseTime: '30–40 mins',
    availability: '24/7 Active',
    services: ['Towing', 'Battery Jumpstart', 'On-site Repair', 'Key Lockout'],
  },
  {
    id: 'lucknow',
    name: 'HRA Lucknow Express Partner',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    lat: 26.8467,
    lng: 80.9462,
    coverage: '45 km radius',
    responseTime: '30–40 mins',
    availability: '24/7 Active',
    services: ['Towing', 'On-site Repair', 'Fuel Delivery', 'Battery Jumpstart'],
  },
  {
    id: 'indore',
    name: 'HRA Indore Central Partner',
    city: 'Indore',
    state: 'Madhya Pradesh',
    lat: 22.7196,
    lng: 75.8577,
    coverage: '40 km radius',
    responseTime: '25–35 mins',
    availability: '24/7 Active',
    services: ['Towing', 'On-site Repair', 'Tyre Repair'],
  },
  {
    id: 'chandigarh',
    name: 'HRA Chandigarh North Hub',
    city: 'Chandigarh',
    state: 'Punjab & Haryana',
    lat: 30.7333,
    lng: 76.7794,
    coverage: '45 km radius',
    responseTime: '25–35 mins',
    availability: '24/7 Active',
    services: ['Towing', 'Flatbed', 'Battery Jumpstart', 'EV Support'],
  },
  {
    id: 'kochi',
    name: 'HRA Kochi South Partner',
    city: 'Kochi',
    state: 'Kerala',
    lat: 9.9312,
    lng: 76.2673,
    coverage: '40 km radius',
    responseTime: '30–40 mins',
    availability: '24/7 Active',
    services: ['Towing', 'On-site Repair', 'Battery Jumpstart'],
  },
];

const CLEAN_MAP_STYLES = [
  { featureType: 'poi', elementType: 'labels', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', stylers: [{ visibility: 'off' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#dbeafe' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#fde68a' }] },
  { featureType: 'landscape', elementType: 'geometry', stylers: [{ color: '#f8fafc' }] },
];

function getPinIcon(isActive) {
  const fill = isActive ? '#D0021B' : '#1B3A6B';
  const ring = isActive ? '#F5A623' : '#ffffff';
  const size = isActive ? 38 : 30;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 36 36">
    <circle cx="18" cy="18" r="15" fill="${fill}" stroke="${ring}" stroke-width="3"/>
    <circle cx="18" cy="18" r="5" fill="#ffffff"/>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export default function ServiceNetwork() {
  const [providers, setProviders] = React.useState([]);
  const [totalPartners, setTotalPartners] = React.useState(0);
  const [serviceCategories, setServiceCategories] = React.useState([]);
  const [loadingProviders, setLoadingProviders] = React.useState(true);
  const [providersError, setProvidersError] = React.useState(null);
  const [selectedState, setSelectedState] = React.useState('All');
  const [selectedService, setSelectedService] = React.useState('All');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [activeProvider, setActiveProvider] = React.useState(null);
  const [mapCenter, setMapCenter] = React.useState({ lat: 22.5937, lng: 78.9629 });
  const [mapZoom, setMapZoom] = React.useState(5);

  React.useEffect(() => {
    let active = true;
    websiteApi
      .get(endpoints.serviceCategories())
      .then((res) => {
        if (!active) return;
        const payload = res.data;
        const rows = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload?.categories)
            ? payload.categories
            : Array.isArray(payload?.results)
              ? payload.results
              : Array.isArray(payload)
                ? payload
                : [];
        if (rows.length > 0) {
          setServiceCategories(rows);
        }
      })
      .catch(() => {});

    setLoadingProviders(true);
    setProvidersError(null);
    websiteApi
      .get(endpoints.providers())
      .then((res) => {
        if (!active) return;
        const payload = res.data;
        const rows = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload?.providers)
            ? payload.providers
            : Array.isArray(payload?.results)
              ? payload.results
              : Array.isArray(payload)
                ? payload
                : [];
        const valid = rows
          .map((item, idx) => {
            const lat = Number(item.latitude ?? item.lat);
            const lng = Number(item.longitude ?? item.lng);
            if (!lat || !lng || Number.isNaN(lat) || Number.isNaN(lng)) return null;

            let normalizedServices = [];
            if (Array.isArray(item.services) && item.services.length > 0) {
              normalizedServices = item.services
                .map((s) => (typeof s === 'string' ? s : s?.title || s?.name || ''))
                .filter(Boolean);
            } else if (typeof item.services === 'string' && item.services.trim()) {
              normalizedServices = item.services
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean);
            } else if (Array.isArray(item.service_categories) && item.service_categories.length > 0) {
              normalizedServices = item.service_categories
                .map((s) => (typeof s === 'string' ? s : s?.title || s?.name || s?.category_name || ''))
                .filter(Boolean);
            }

            const rawCategoryIds = Array.isArray(item.service_category_ids)
              ? item.service_category_ids
              : Array.isArray(item.category_ids)
                ? item.category_ids
                : Array.isArray(item.service_categories)
                  ? item.service_categories.map((c) => c?.id ?? c?.category_id ?? c)
                  : item.category_id
                    ? [item.category_id]
                    : [];

            return {
              id: item.id ?? item.pk ?? `provider-${idx}`,
              name: 'Hindustan Roadside Assistance',
              phone: '9512245678',
              city: item.city?.title || item.city?.name || item.city_name || (typeof item.city === 'string' ? item.city : ''),
              state: item.state?.title || item.state?.name || item.state_name || (typeof item.state === 'string' ? item.state : ''),
              lat,
              lng,
              coverage: item.coverage_radius || item.coverage || '40 km radius',
              responseTime: item.response_time || item.avg_response_time || '25–35 mins',
              availability: item.availability || '24/7 Active',
              serviceCategoryIds: rawCategoryIds.map((v) => Number(v)).filter((n) => !Number.isNaN(n)),
              services: normalizedServices,
            };
          })
          .filter(Boolean);

        setProviders(valid);
        const apiTotal = Number(payload?.meta?.total ?? payload?.total ?? payload?.total_partners);
        setTotalPartners(!Number.isNaN(apiTotal) && apiTotal > 0 ? apiTotal : valid.length);
        setActiveProvider(valid[0] || null);
      })
      .catch((err) => {
        console.error('Error fetching providers:', err);
        if (active) {
          setProvidersError(err);
          setProviders([]);
          setTotalPartners(0);
          setActiveProvider(null);
        }
      })
      .finally(() => {
        if (active) setLoadingProviders(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const states = React.useMemo(() => {
    const unique = Array.from(new Set(providers.map((p) => p.state).filter(Boolean))).sort();
    return ['All', ...unique];
  }, [providers]);

  const uniqueCitiesCount = React.useMemo(
    () => new Set(providers.map((p) => p.city).filter(Boolean)).size,
    [providers]
  );

  const uniqueStatesCount = React.useMemo(
    () => Math.max(0, states.length - 1),
    [states]
  );

  const serviceFilterOptions = React.useMemo(() => {
    const dynamicCats = serviceCategories
      .map((c) => ({
        id: c.id ?? c.category_id ?? c.slug ?? c.title ?? c.name,
        title: c.title || c.name || c.category_name || c.service_category_name || c.label || '',
      }))
      .filter((c) => c.title);
    return [{ id: 'All', title: 'All' }, ...dynamicCats];
  }, [serviceCategories]);

  const filteredProviders = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const activeCat = serviceFilterOptions.find((opt) => opt.title === selectedService);
    return providers.filter((p) => {
      const matchState = selectedState === 'All' || p.state === selectedState;
      const matchService =
        selectedService === 'All' ||
        (activeCat &&
          activeCat.id !== 'All' &&
          (p.serviceCategoryIds || []).map(String).includes(String(activeCat.id))) ||
        (p.services || []).some((s) => s.toLowerCase().includes(selectedService.toLowerCase()));
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.state.toLowerCase().includes(q);
      return matchState && matchService && matchSearch;
    });
  }, [providers, serviceFilterOptions, selectedState, selectedService, searchQuery]);

  const handleSelectProvider = (provider) => {
    setActiveProvider(provider);
    setMapCenter({ lat: provider.lat, lng: provider.lng });
    setMapZoom(8);
  };

  const resetMapView = () => {
    setSelectedState('All');
    setSelectedService('All');
    setSearchQuery('');
    setMapCenter({ lat: 22.5937, lng: 78.9629 });
    setMapZoom(5);
  };

  return (
    <>
      <Head
        title="Pan-India Service Network - Hindustan Assistance"
        description="Explore Hindustan Assistance roadside assistance and towing coverage hubs across India."
      />
      <div className="min-h-screen bg-gray-50">
        {/* Premium Hero Section */}
        <section
          className="relative overflow-hidden text-white"
          style={{ background: 'linear-gradient(135deg, #0b1b36 0%, #1B3A6B 55%, #0f254a 100%)' }}
        >
          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
            style={{ background: 'rgba(208, 2, 27, 0.16)', filter: 'blur(70px)' }}
          />
          <div
            className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none"
            style={{ background: 'rgba(245, 166, 35, 0.14)', filter: 'blur(70px)' }}
          />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-24 text-center">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-5"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span>
                {loadingProviders
                  ? 'Syncing Pan-India Coverage...'
                  : `Live Pan-India Coverage · ${totalPartners} Active Partners`}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight mb-4">
              Roadside Help Across <span style={{ color: '#F5A623' }}>Every Road in India</span>
            </h1>
            <p className="text-sm sm:text-lg text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed">
              Tap any pin on the India map to view our active service hubs, response times, and roadside capabilities —
              so you always drive with confidence.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
              {[
                { label: 'Active Cities', value: loadingProviders ? '...' : `${uniqueCitiesCount} Cities`, icon: MapPin },
                { label: 'Authorised Network', value: loadingProviders ? '...' : `${totalPartners} Partners`, icon: Award },
                { label: 'States Covered', value: loadingProviders ? '...' : `${uniqueStatesCount} States`, icon: Shield },
                { label: 'Service Categories', value: loadingProviders ? '...' : `${serviceCategories.length} Services`, icon: Clock },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl p-4 text-left"
                    style={{
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.14)',
                    }}
                  >
                    <Icon className="w-5 h-5 mb-2" style={{ color: '#F5A623' }} />
                    <div className="text-lg sm:text-xl font-extrabold text-white">{stat.value}</div>
                    <div className="text-xs text-blue-100">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Overlapping Interactive Filter Bar + Map + Spotlight */}
        <section
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10 space-y-6"
          style={{ paddingBottom: '4rem' }}
        >
          {/* Search & Filter Card */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-4 sm:p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="md:col-span-2 flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 focus-within:border-primary">
                <Search className="w-4 h-4 text-gray-400 shrink-0 mr-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search city, state, or service hub (e.g. Surat, Mumbai, Delhi)..."
                  className="w-full py-3 bg-transparent text-sm text-gray-800 focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full py-3 px-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 focus:outline-none"
                >
                  {states.map((st) => (
                    <option key={st} value={st}>
                      {st === 'All' ? 'All States / Regions' : st}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={resetMapView}
                  className="inline-flex items-center gap-1.5 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1" style={{ gap: '8px' }}>
              <span className="text-xs font-semibold text-gray-500 mr-1">Filter by service:</span>
              {serviceFilterOptions.map((svc) => {
                const active = selectedService === svc.title;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setSelectedService(svc.title)}
                    className="rounded-full text-xs font-semibold transition-all"
                    style={{
                      padding: '7px 16px',
                      backgroundColor: active ? '#1B3A6B' : '#f3f4f6',
                      color: active ? '#ffffff' : '#374151',
                      boxShadow: active ? '0 2px 6px rgba(27, 58, 107, 0.25)' : 'none',
                    }}
                  >
                    {svc.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Map & Spotlight Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Interactive India Map */}
            <div className="col-span-1 lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
              <div
                className="px-5 py-3.5 border-b border-gray-100 flex flex-wrap items-center justify-between gap-2"
                style={{ background: '#f8fafc' }}
              >
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  <span className="text-sm font-bold text-gray-900">India Live Coverage Map</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#1B3A6B' }} />
                    Service Hub
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#D0021B' }} />
                    Selected Hub
                  </span>
                </div>
              </div>

              <div className="w-full" style={{ height: '620px' }}>
                <APIProvider apiKey="AIzaSyCLHN0pi6f8JptiuHTaP6GPScSohZSh9aM">
                  <Map
                    center={mapCenter}
                    zoom={mapZoom}
                    styles={CLEAN_MAP_STYLES}
                    onCenterChanged={(ev) => setMapCenter(ev.detail.center)}
                    onZoomChanged={(ev) => setMapZoom(ev.detail.zoom)}
                    gestureHandling="greedy"
                    disableDefaultUI={false}
                    style={{ width: '100%', height: '100%' }}
                  >
                    {filteredProviders.map((provider) => {
                      const isActive = activeProvider?.id === provider.id;
                      return (
                        <Marker
                          key={provider.id}
                          position={{ lat: provider.lat, lng: provider.lng }}
                          title={`${provider.name} (${provider.city})`}
                          icon={getPinIcon(isActive)}
                          onClick={() => handleSelectProvider(provider)}
                        />
                      );
                    })}

                    {activeProvider && (
                      <InfoWindow
                        position={{ lat: activeProvider.lat, lng: activeProvider.lng }}
                        onCloseClick={() => setActiveProvider(null)}
                      >
                        <div className="p-1 max-w-xs text-left">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-green-700 mb-0.5">
                            ● {activeProvider.availability}
                          </div>
                          <div className="font-bold text-sm text-gray-900">{activeProvider.name}</div>
                          <div className="text-xs text-gray-600 mt-0.5">
                            {activeProvider.city}, {activeProvider.state}
                          </div>
                          <a
                            href="tel:9512245678"
                            className="inline-flex items-center gap-1 text-xs font-bold text-primary mt-1 hover:underline"
                          >
                            <Phone className="w-3 h-3" />
                            <span>9512245678</span>
                          </a>
                          <div className="text-xs font-semibold text-gray-700 mt-1">
                            Avg Arrival: {activeProvider.responseTime} • {activeProvider.coverage}
                          </div>
                        </div>
                      </InfoWindow>
                    )}
                  </Map>
                </APIProvider>
              </div>
            </div>

            {/* Right Column: Spotlight Basic Details + Hub Directory */}
            <div className="col-span-1 space-y-5">
              {activeProvider && (
                <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
                  <div
                    className="p-5 text-white"
                    style={{ background: 'linear-gradient(135deg, #1B3A6B 0%, #0f254a 100%)' }}
                  >
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white/15 px-2.5 py-1 rounded-full mb-2.5">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span>{activeProvider.availability}</span>
                    </div>
                    <h2 className="text-xl font-extrabold text-white leading-snug">{activeProvider.name}</h2>
                    <p className="text-xs sm:text-sm text-blue-100 flex items-center gap-1.5 mt-1">
                      <MapPin className="w-4 h-4 shrink-0" style={{ color: '#F5A623' }} />
                      <span>
                        {activeProvider.city}, {activeProvider.state}
                      </span>
                    </p>
                    <a
                      href="tel:9512245678"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white mt-2 bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" style={{ color: '#F5A623' }} />
                      <span>9512245678</span>
                    </a>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-gray-50 border border-gray-100 rounded-xl p-3">
                        <div className="text-gray-500 flex items-center gap-1 mb-1">
                          <Navigation className="w-3.5 h-3.5 text-primary" />
                          <span>Coverage Radius</span>
                        </div>
                        <div className="font-bold text-gray-900 text-sm">{activeProvider.coverage}</div>
                      </div>
                      <div className="bg-gray-50 border border-gray-100 rounded-xl p-3">
                        <div className="text-gray-500 flex items-center gap-1 mb-1">
                          <Clock className="w-3.5 h-3.5 text-destructive" />
                          <span>Avg Arrival</span>
                        </div>
                        <div className="font-bold text-gray-900 text-sm">{activeProvider.responseTime}</div>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 flex items-center gap-1.5">
                        <Wrench className="w-3.5 h-3.5 text-primary" />
                        <span>Services Provided Here</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {(activeProvider.services || []).map((svc) => (
                          <span
                            key={svc}
                            className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-blue-50 text-primary font-semibold"
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            <span>{svc}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-green-50 border border-green-100 rounded-xl p-3 text-xs text-green-800 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-green-600 shrink-0" />
                      <span>Cashless assistance available under active HRA membership plans.</span>
                    </div>

                    <div className="flex gap-2.5 pt-1">
                      <Link
                        to="/plans"
                        className="flex-1 text-center text-white text-xs sm:text-sm font-bold py-3 rounded-xl shadow transition-all hover:opacity-95"
                        style={{ backgroundColor: '#D0021B' }}
                      >
                        Get Covered Now
                      </Link>
                      <Link
                        to="/services"
                        className="flex-1 text-center border border-gray-300 hover:bg-gray-50 text-gray-800 text-xs sm:text-sm font-semibold py-3 rounded-xl transition-colors"
                      >
                        All Services
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* Hub Directory */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-gray-50">
                  <h3 className="text-sm font-bold text-gray-900">All Service Hubs</h3>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-primary">
                    {loadingProviders ? 'Syncing...' : `${filteredProviders.length} active`}
                  </span>
                </div>
                <div
                  className="p-2 space-y-1.5"
                  style={{ maxHeight: '200px', overflowY: 'auto' }}
                >
                  {filteredProviders.length > 0 ? (
                    filteredProviders.map((provider) => {
                      const isActive = activeProvider?.id === provider.id;
                      return (
                        <button
                          key={provider.id}
                          type="button"
                          onClick={() => handleSelectProvider(provider)}
                          className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                            isActive
                              ? 'border-blue-500 bg-blue-50 shadow-sm'
                              : 'border-transparent hover:bg-gray-50'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="font-semibold text-sm text-gray-900 truncate">{provider.name}</div>
                            <div className="text-xs text-gray-500 truncate">
                              {provider.city}, {provider.state} · 9512245678
                            </div>
                          </div>
                          <ArrowRight
                            className={`w-4 h-4 shrink-0 ${isActive ? 'text-primary' : 'text-gray-300'}`}
                          />
                        </button>
                      );
                    })
                  ) : (
                    <div className="py-8 px-4 text-center text-xs text-gray-500">
                      {loadingProviders
                        ? 'Loading service hubs from CRM...'
                        : providersError
                          ? `Unable to load providers (${providersError?.response?.status || 'API error'}) from /api/website/providers.`
                          : 'No service hubs match your filter.'}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Customer Trust Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
            {[
              {
                icon: Truck,
                title: 'City & Highway Coverage',
                desc: 'From busy metro streets to remote national highways, our nearest recovery vehicle is always within reach.',
                color: 'bg-blue-50 text-primary',
              },
              {
                icon: Zap,
                title: 'Fast 30-Min Dispatch',
                desc: 'Automated nearest-partner routing ensures help reaches your breakdown location as quickly as possible.',
                color: 'bg-red-50 text-destructive',
              },
              {
                icon: Shield,
                title: 'Verified & Trained Crew',
                desc: 'Every partner workshop and towing operator is background-verified and trained for cars, bikes, and EVs.',
                color: 'bg-amber-50 text-amber-600',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${card.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-1.5">{card.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
