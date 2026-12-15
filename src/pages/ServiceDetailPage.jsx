import React from 'react';
import { useParams } from 'react-router-dom';
import { websiteApi, endpoints } from '../api/client';
import Head from '../components/Head';
import CtaSection from '../components/CtaSection';
import BlogSection from '../components/BlogSection';
import FAQSection from '../components/FAQSection';

export default function ServiceDetailPage() {
  const {
      slug: e
    } = useParams(),
    [t, s] = React.useState(null),
    [i, o] = React.useState(!0),
    [l, u] = React.useState(0);
  React.useEffect(() => {
    (async () => {
      try {
        const m = await websiteApi.get(endpoints.serviceDetail(e));
        const payload = m.data?.data ?? m.data;
        s(payload), window.scrollTo(0, 0);
      } catch (m) {
        console.error("Service not found:", m);
      } finally {
        o(!1);
      }
    })();
  }, [e]);
  const p = [{
    number: "1",
    title: "Provide Location",
    description: "Select Vehicle category and RSA Package"
  }, {
    number: "2",
    title: "Vehicle Details",
    description: "Different cars require different unlocking techniques. Share your vehicle model for tailored service."
  }, {
    number: "3",
    title: "Professional Service",
    description: "Trying to unlock the car yourself may cause damage. Trust our professionals for a damage-free solution."
  }, {
    number: "4",
    title: "Identity Verification",
    description: "For security reasons, we may ask for identification to confirm vehicle ownership before proceeding with the lockout service."
  }];
  const serviceTitle = t?.title || t?.serviceName || t?.name || "";
  const serviceDesc = t?.meta_description || t?.description || t?.summary || "";
  const image1 = t?.image1_url || t?.content1_image_url || t?.image_url || "/images/services/service-1.webp";
  const image2 = t?.image2_url || t?.content2_image_url || t?.image_url || "/images/services/service-1.webp";
  const dynamicPoints = Array.isArray(t?.crucial_points) && t.crucial_points.length > 0
    ? t.crucial_points
    : (Array.isArray(t?.highlights) && t.highlights.length > 0 ? t.highlights : p);
  return i ? <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" /></div> : t ? <><Head title={t?.meta_title || serviceTitle} description={serviceDesc} keywords={Array.isArray(t.keywords) ? t?.keywords.join(", ") : (t.meta_keywords || t.keywords)} /><div className="min-h-screen bg-gray-50"><section className="relative w-full min-h-[300px] md:min-h-[400px] py-16 md:py-24 bg-cover bg-center bg-no-repeat" style={{
        backgroundImage: `url(${t.banner_image_url || t.image_url})`
      }}><div className="absolute inset-0 bg-black/40" /><div className="relative z-10 flex items-center justify-center min-h-[300px] md:min-h-[300px] px-4"><div className="max-w-4xl mx-auto text-center"><h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">{serviceTitle}</h1></div></div></section><section className="py-12 md:py-20 bg-gray-50"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"><div>{t?.content1 ? <div className="prose prose-sm sm:prose-lg max-w-none" dangerouslySetInnerHTML={{
                __html: t.content1
              }} /> : <p className="text-gray-600 leading-relaxed">{serviceDesc}</p>}</div><div><img src={image1} alt={serviceTitle || "Service in action"} className="rounded-lg shadow-lg w-full" onError={ev => { ev.currentTarget.src = "/images/services/service-1.webp"; }} /></div></div></div></section>{t.content2 && <section className="py-12 md:py-20"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"><div className="relative"><img src={image2} alt={serviceTitle || "Emergency service"} className="rounded-lg shadow-lg w-full" onError={ev => { ev.currentTarget.src = "/images/services/service-1.webp"; }} /></div><div><div className="prose prose-sm sm:prose-lg max-w-none" dangerouslySetInnerHTML={{
                __html: t.content2
              }} /></div></div></div></section>}{t.map_section && <section className="py-8"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="map-section" dangerouslySetInnerHTML={{ __html: t.map_section }} /></div></section>}<div className="py-12 md:py-16 bg-white"><div className="max-w-7xl mx-auto px-4 sm:px-6"><div className="text-center mb-12 md:mb-16"><h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">Crucial things to keep in mind</h2></div><div className="relative"><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">{dynamicPoints.map((f, m) => <div key={f.number || f.id || m} className="text-center"><div className="relative mb-8"><div className="w-24 h-24 mx-auto bg-white border-4 border-gray-300 rounded-full flex items-center justify-center mb-6"><span className="text-4xl font-bold text-black">{f.number || m + 1}</span></div>{m < dynamicPoints.length - 1 && <div className="md:hidden w-0.5 h-8 bg-gray-300 mx-auto" />}</div><div className="space-y-4"><h3 className="text-xl font-semibold text-gray-900">{f.title}</h3><p className="text-gray-600 text-sm leading-relaxed">{f.description}</p></div></div>)}</div></div></div></div><CtaSection /><section className="pt-16 how-it-work-section"><h2 className="text-center text-[#E31E24] font-semibold text-2xl">How It Works</h2><div className="container relative mt-20 mx-auto"><div className="hidden lg:block h-[3px] w-[950px] md:w-[720px] xl:w-[900px] mx-auto bg-gray-200"><div className="h-full bg-[#E31E24] w-0 transition-all duration-700" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" /></div><div className="flex flex-wrap justify-center items-start text-center transform lg:-translate-y-[23%] step-container"><div className="w-full sm:w-1/2 lg:w-1/4 px-4 mb-10" data-aos="fade-up" data-aos-duration="3000"><div className="icon-wrapper border-2 border-solid mx-auto h-[70px] w-[70px] bg-white flex justify-center items-center rounded-full"><img src="/assets/icons/touch-screen.png" alt="" className="h-[40px] w-[40px]" /></div><p className="mt-3 lg:mt-4">Select Vehicle category <br />and RSA Package</p></div><div className="w-full sm:w-1/2 lg:w-1/4 px-4 mb-10" data-aos="fade-up" data-aos-duration="3000"><div className="icon-wrapper border-2 border-solid mx-auto h-[70px] w-[70px] bg-white flex justify-center items-center rounded-full"><img src="/assets/icons/credit-card.png" alt="" className="h-[40px] w-[40px]" /></div><p className="mt-3 lg:mt-4">Complete <br /> Payment</p></div><div className="w-full sm:w-1/2 lg:w-1/4 px-4 mb-10" data-aos="fade-up" data-aos-duration="3000"><div className="icon-wrapper border-2 border-solid mx-auto h-[70px] w-[70px] bg-white flex justify-center items-center rounded-full"><img src="/assets/icons/money.png" alt="" className="h-[40px] w-[40px]" /></div><p className="mt-3 lg:mt-4">Get e-copy of RSA <br />Policy Document</p></div><div className="w-full sm:w-1/2 lg:w-1/4 px-4 mb-10" data-aos="fade-up" data-aos-duration="3000"><div className="icon-wrapper border-2 border-solid mx-auto h-[70px] w-[70px] bg-white flex justify-center items-center rounded-full"><img src="/assets/icons/vehicle.png" alt="" className="h-[40px] w-[40px]" /></div><p className="mt-3 lg:mt-4">Avail hassle-free <br />RSA Services</p></div></div></div></section><FAQSection faqs={t?.faqs} /><BlogSection /></div></> : <div className="min-h-screen flex items-center justify-center"><p className="text-gray-500">Service not found.</p></div>;
}
