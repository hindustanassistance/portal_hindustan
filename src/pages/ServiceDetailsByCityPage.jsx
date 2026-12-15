import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { websiteApi, endpoints } from '../api/client';
import { getServicePayload } from '../utils/helpers';
import Head from '../components/Head';

export default function ServiceDetailsByCityPage() {
  const {
      slug: e,
      city: t
    } = useParams(),
    s = useNavigate(),
    [i, o] = React.useState(null),
    [l, u] = React.useState(!0),
    [p, f] = React.useState(null),
    m = (() => {
      const b = String(e || ""),
        S = String(t || "");
      if (!b || !S) return b;
      const E = `-${S}`;
      return b.endsWith(E) ? b.slice(0, -E.length) : b;
    })();
  if (React.useEffect(() => {
    let b = !0;
    const S = async () => {
      var E;
      u(!0), f(null);
      try {
        const R = await websiteApi.get(endpoints.serviceDetailByCity(m, t)),
          _ = getServicePayload(R);
        b && o(_), window.scrollTo(0, 0);
        const A = _ == null ? void 0 : _.slug;
        A && A !== e && s(`/services/${encodeURIComponent(t)}/${encodeURIComponent(A)}`, {
          replace: !0
        });
      } catch (R) {
        if (((E = R == null ? void 0 : R.response) == null ? void 0 : E.status) === 404) {
          s(`/${encodeURIComponent(m)}`, {
            replace: !0
          });
          return;
        }
        b && f(R);
      } finally {
        b && u(!1);
      }
    };
    if (!(!m || !t)) return S(), () => {
      b = !1;
    };
  }, [m, t, s, e]), React.useEffect(() => {
    const b = Array.from(document.querySelectorAll(".accordion-header")),
      S = new Map();
    return b.forEach(E => {
      const R = () => {
        const _ = E.closest(".accordion-item");
        _ && _.classList.toggle("accordianactive");
      };
      E.addEventListener("click", R), S.set(E, R);
    }), () => {
      S.forEach((E, R) => R.removeEventListener("click", E)), S.clear();
    };
  }, [i]), l) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" /></div>;
  if (p || !i) return <div className="min-h-screen flex items-center justify-center"><div className="text-center"><h1 className="text-2xl font-bold text-gray-900">Service not found</h1><p className="text-gray-600 mt-2 text-sm">No details available for <span className="font-semibold">{m || e}</span> in <span className="font-semibold">{t}</span>.</p></div></div>;
  const y = (i == null ? void 0 : i.title) ?? (i == null ? void 0 : i.serviceName) ?? "Service",
    j = (i == null ? void 0 : i.description) ?? "";
  return <><Head title={y} description={j} keywords={Array.isArray(i == null ? void 0 : i.keywords) ? i.keywords.join(", ") : i == null ? void 0 : i.keywords} /><div className="min-h-screen bg-gray-50"><section className="relative w-full min-h-[260px] md:min-h-[360px] py-16 bg-cover bg-center" style={{
        backgroundImage: i != null && i.image_url ? `url(${i.image_url})` : void 0
      }}><div className="absolute inset-0 bg-black/40" /><div className="relative z-10 flex items-center justify-center px-4"><div className="text-center"><h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">{y}</h1><p className="mt-3 text-white/90 text-sm md:text-base">Serving <span className="font-semibold">{t}</span></p></div></div></section><section className="py-10"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="grid lg:grid-cols-1 gap-10 items-start" id="blog-inside"><div>{i != null && i.content1 ? <div className="prose prose-sm sm:prose-lg max-w-none" dangerouslySetInnerHTML={{
                __html: i.content1
              }} /> : <p className="text-gray-600">{j}</p>}</div></div>{i != null && i.content2 ? <div className="mt-10" id="blog-inside"><div className="prose prose-sm sm:prose-lg max-w-none" dangerouslySetInnerHTML={{
              __html: i.content2
            }} /></div> : null}{i != null && i.map_section ? <div className="mt-10"><div className="map-section" dangerouslySetInnerHTML={{
              __html: i.map_section
            }} /></div> : null}</div></section></div></>;
}
