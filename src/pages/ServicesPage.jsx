import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Phone, Clock } from 'lucide-react';
import { websiteApi, endpoints } from '../api/client';
import CitySelectorModal from '../components/CitySelectorModal';

export default function ServicesPage() {
  const [t, s] = React.useState([]),
    [i, o] = React.useState(!0),
    [l, u] = React.useState(null),
    [p, f] = React.useState(!1),
    [m, y] = React.useState(null),
    j = useNavigate(),
    b = E => {
      const R = (E == null ? void 0 : E.slug) ?? (E == null ? void 0 : E.service_slug) ?? (E == null ? void 0 : E.id);
      if (!R) return;
      if (!((E == null ? void 0 : E.has_cities) === !0 || Number((E == null ? void 0 : E.cities_count) || 0) > 0)) {
        j(`/${encodeURIComponent(R)}`);
        return;
      }
      y(R), f(!0);
    };
  React.useEffect(() => {
    let E = !0;
    return (async () => {
      o(!0), u(null);
      try {
        const _ = await websiteApi.get(endpoints.services());
        const A = _.data,
          N = Array.isArray(A) ? A : A?.data ?? A?.results ?? [];
        E && s(N || []);
      } catch (_) {
        console.error("Failed to load Services:", _), E && u(_);
      } finally {
        E && o(!1);
      }
    })(), () => {
      E = !1;
    };
  }, []);
  const S = "/assets/images/about.webp";
  return i ? <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-8"><div className="max-w-7xl mx-auto"><div className="text-center mb-8"><div className="h-8 w-64 bg-gray-200 rounded mx-auto animate-pulse" /></div><div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">{Array.from({
          length: 6
        }).map((E, R) => <div key={R} className="bg-white rounded-3xl shadow p-4 animate-pulse h-72" />)}</div></div></div> : l ? <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-8"><div className="max-w-3xl mx-auto text-center"><h2 className="text-2xl font-bold mb-4">Failed to load services</h2><p className="text-gray-600 mb-6">Something went wrong while fetching services. Please try again later.</p><pre className="bg-gray-50 p-4 rounded text-sm overflow-auto">{String((l == null ? void 0 : l.message) || l)}</pre></div></div> : <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50"><section className="py-12 md:py-20"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="text-center mb-12 md:mb-16"><div className="flex items-center justify-center space-x-2 mb-4"><div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" /><span className="text-primary font-semibold">ALL SERVICES</span><div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" /></div><h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-gray-900 mb-6">Complete Towing & Roadside Solutions</h1><p className="text-gray-600 text-base sm:text-xl max-w-3xl mx-auto">Professional, reliable, and available 24/7. Choose from our comprehensive range of towing and roadside assistance services.</p></div></div></section><section className="pb-20"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">{t.map((E, R) => {
            const _ = E._id ?? E.id ?? `service-${R}`,
              A = E.slug ?? (E.serviceName ? E.serviceName.toLowerCase().replace(/\s+/g, "-") : _),
              N = E.serviceName ?? E.title ?? E.name ?? "Service",
              k = E.description ?? E.summary ?? "",
              T = E.image_url ?? E.image ?? E.imageUrl ?? S;
            return <button key={_} type="button" onClick={() => b({
              ...E,
              slug: A
            })} className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2"><div className="relative overflow-hidden"><img src={T || S} alt={N} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" onError={P => {
                  P.currentTarget.src = S;
                }} /><div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" /></div><div className="p-6"><h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">{N}</h3><p className="text-gray-600 mb-4 text-sm leading-relaxed">{k}</p><div className="flex items-center justify-between"><span className="text-primary font-semibold text-sm">Learn More</span><ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-2 transition-transform" /></div></div></button>;
          })}</div></div></section><section className="py-16 bg-white"><div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Need Immediate Assistance?</h2><p className="text-gray-600 text-lg mb-8">Our team is available 24/7 for emergency towing and roadside assistance.</p><div className="flex flex-col sm:flex-row gap-4 justify-center"><a href="tel:+919512245678" className="inline-flex items-center justify-center space-x-2 bg-destructive text-white px-5 sm:px-8 py-3 sm:py-4 rounded-full hover:bg-red-700 transition-all transform hover:scale-105 text-sm sm:text-base"><Phone className="w-5 h-5 shrink-0" /><span className="font-semibold">Call Now: 1800 2121 833 | 95122 45678</span></a><a href="/contact" className="inline-flex items-center justify-center space-x-2 bg-primary text-white px-5 sm:px-8 py-3 sm:py-4 rounded-full hover:bg-blue-700 transition-all transform hover:scale-105 text-sm sm:text-base"><Clock className="w-5 h-5 shrink-0" /><span className="font-semibold">Request Service</span></a></div></div></section><CitySelectorModal open={p} onOpenChange={f} onSelectCity={E => {
      if (!m) return;
      if (!E) {
        j(`/${encodeURIComponent(m)}`), f(!1);
        return;
      }
      const R = (E == null ? void 0 : E.slug) ?? (E == null ? void 0 : E.city_slug);
      R && (j(`/services/${encodeURIComponent(R)}/${encodeURIComponent(m)}`), f(!1));
    }} /></div>;
}
