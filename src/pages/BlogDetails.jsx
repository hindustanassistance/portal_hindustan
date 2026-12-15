import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { websiteApi, endpoints } from '../api/client';
import Head from '../components/Head';

export default function BlogDetails() {
  const e = useNavigate(),
    {
      state: t,
      city: s,
      area: i,
      slug: o
    } = useParams(),
    [l, u] = React.useState(null),
    [p, f] = React.useState(!0),
    [openFaq, setOpenFaq] = React.useState(null);
  React.useEffect(() => {
    let j = !0;
    const apiTarget = t && s ? `${t}/${s}/${o}` : o;
    return o && (async () => {
      f(!0);
      try {
        const S = await websiteApi.get(endpoints.blogDetail(apiTarget));
        if (!j) return;
        const E = S.data?.data || S.data;
        u(E);
        const canonicalPath = E?.website_path || E?.seo_url;
        if (canonicalPath && window.location.pathname !== canonicalPath) {
          e(canonicalPath, { replace: !0 });
        }
        window.scrollTo(0, 0);
      } catch (S) {
        console.error("Failed to fetch blog:", S), j && u(null);
      } finally {
        j && f(!1);
      }
    })(), () => {
      j = !1;
    };
  }, [t, s, o]), React.useEffect(() => {
    const j = Array.from(document.querySelectorAll(".accordion-header")),
      b = new Map();
    return j.forEach(S => {
      const E = () => {
        const R = S.closest(".accordion-item");
        R && R.classList.toggle("accordianactive");
      };
      S.addEventListener("click", E), b.set(S, E);
    }), () => {
      b.forEach((S, E) => E.removeEventListener("click", S)), b.clear();
    };
  }, [l]);
  const m = j => {
    const b = j.target.closest("a");
    if (!b) return;
    const S = b.getAttribute("href");
    S && (S.startsWith("http") || S.startsWith("mailto:") || S.startsWith("tel:") || (j.preventDefault(), e(S.replace(/\.html$/, ""))));
  };
  if (p) return <div className="text-center py-20 text-gray-500">Loading blog...</div>;
  if (!l) return <div className="text-center py-20 text-red-500">Blog not found.</div>;
  const y = [];
  const stateLabel = l.state?.title || l.state?.name;
  const cityLabel = l.city?.title || l.city?.name;
  const areaLabel = l.area?.title || l.area?.name;
  stateLabel && l.state?.slug && y.push({ name: stateLabel });
  cityLabel && l.city?.slug && y.push({ name: cityLabel });
  areaLabel && l.area?.slug && y.push({ name: areaLabel });
  const heroImage = l.banner_image_url || l.feature_image_url || l.image_url;
  const bodyHtml = l.description || l.content || "";
  const faqsList = Array.isArray(l.faqs) ? l.faqs : [];
  return <><Head title={l.meta_title || l.title} description={l.meta_description || l.meta_desc || l.short_description || ""} keywords={Array.isArray(l.meta_keywords) ? l.meta_keywords.join(", ") : (l.meta_keywords || (Array.isArray(l.keywords) ? l.keywords.join(", ") : l.keywords || ""))} /><section className="relative overflow-hidden bg-primary text-primary-foreground"><div className="absolute inset-0 opacity-10" style={{
        backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)",
        backgroundSize: "20px 20px"
      }} /><div className="relative container mx-auto px-4 py-20"><div className="text-center text-white"><div className="text-2xl md:text-3xl mb-2">Blog</div><div className="text-4xl md:text-6xl font-bold mb-4">Hindustan <span className="text-orange-400">Assistance</span></div><div className="text-sm mb-3"><Link to="/" className="hover:underline">Home</Link> / <Link to="/blog" className="hover:underline">Blog</Link>{y.map((j, b) => <span key={b}>  / {j.name}</span>)}  / {l.title}</div></div></div></section><div className="max-w-5xl mx-auto px-4 py-16" id="blog-inside"><div className="container"><h1 className="text-3xl md:text-4xl lg:text-3xl font-bold leading-tight">{l.title}</h1><br />{heroImage && <img src={heroImage} alt={l.title} className="w-full rounded-2xl shadow-md object-cover" />}</div><div onClick={m} className="prose prose-sm sm:prose-lg max-w-none mt-8" dangerouslySetInnerHTML={{
        __html: bodyHtml
      }} />{faqsList.length > 0 && <div className="mt-12 border-t pt-8"><h2 className="text-2xl font-bold mb-6 text-gray-900">Frequently Asked Questions</h2><div className="space-y-3">{faqsList.map((faq, idx) => <div key={faq.id || idx} className="border rounded-xl bg-white shadow-sm overflow-hidden"><button type="button" onClick={() => setOpenFaq(openFaq === idx ? null : idx)} className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-gray-900 hover:bg-gray-50"><span>{faq.question}</span><span className="ml-4 text-xl">{openFaq === idx ? "−" : "+"}</span></button>{openFaq === idx && <div className="px-5 pb-4 text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: faq.answer || "" }} />}</div>)}</div></div>}</div>{l.map_section && <div className="container my-10"><div className="map-section" dangerouslySetInnerHTML={{
        __html: l.map_section
      }} /></div>}<div className="container my-5"><div className="main-disclaimer"><div className="header text-center py-5"><img src="/nav-logo.png" className="h-10 w-auto" alt="nav-logo" /><p className="lead text-white">Your Trusted Partner on Every Road</p></div><div className="p-4 p-md-5"><div className="mb-5"><h2 className="text-primary mb-4">About Hindustan Assistance</h2><p className="lead">Hindustan Assistance is one of the most trusted roadside assistance companies in India, offering reliable support to <b>two-wheelers, four-wheelers, trucks, and heavy-duty vehicles.</b> With several years of experience in the field, we specialize in providing hassle-free assistance plans that ensure drivers stay safe and stress-free on the road.</p></div><div className="disclaimer rounded p-4"><h3 className="text-danger mb-3">⚠️ Disclaimer</h3><p className="mb-0 text-dark">Disclaimer: Hindustan Assistance is an independent, third-party roadside assistance provider. <b>We are not affiliated with, nor the official roadside assistance provider for, any automobile or bike brand.</b> Our services are designed to support all types of vehicles and brands with complete reliability and professional care.</p></div></div></div></div></>;
}
