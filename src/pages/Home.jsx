import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Clock, Users, Star, Shield, Zap, Wrench, Car, ArrowRight, Download } from 'lucide-react';
import { Card, CardContent, Button, Skeleton } from '../components/ui';
import { serviceImg1, serviceImg2, serviceImg3, apppreview } from '../utils/helpers';
import Head from '../components/Head';
import CtaSection from '../components/CtaSection';
import BlogSection from '../components/BlogSection';
import { useTestimonials } from '../hooks/useTestimonials';
import { websiteApi, endpoints } from '../api/client';

const SERVICE_ICONS = [Truck, Shield, Zap];

const Home = () => {
  const { testimonials, loading: testimonialsLoading, error: testimonialsError } = useTestimonials();
  const [services, setServices] = React.useState([]);
  const [servicesLoading, setServicesLoading] = React.useState(true);
  const [servicesError, setServicesError] = React.useState(null);

  React.useEffect(() => {
    let active = true;
    setServicesLoading(true);
    setServicesError(null);
    websiteApi.get(endpoints.services())
      .then((res) => {
        if (!active) return;
        const payload = res.data;
        const rows = Array.isArray(payload) ? payload : (payload?.data ?? payload?.results ?? []);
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
              image: item.image_url ?? item.image ?? item.imageUrl ?? '/placeholder.svg',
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
  const e = [{
      name: "Towing",
      color: "bg-blue-100 text-blue-700"
    }, {
      name: "On-site Repair",
      color: "bg-purple-100 text-purple-700"
    }, {
      name: "Battery Jumpstart",
      color: "bg-green-100 text-green-700"
    }],
    t = [{
      number: "35+",
      label: "Vehicles all over India",
      icon: <Truck className="w-6 h-6" />
    }, {
      number: "7500+",
      label: "Authorised service Provider",
      icon: <Clock className="w-6 h-6" />
    }, {
      number: "100+",
      label: "Hindustan staff all over India",
      icon: <Users className="w-6 h-6" />
    }, {
      number: "9000+",
      label: "Happy customers till date",
      icon: <Star className="w-6 h-6" />
    }];
  return <><Head title="24/7 Roadside Assistance & Towing Service in India" description="Know more about 24/7 roadside assistance and towing facilities in India. Visit the Hindustan Roadside Assistance website for more details on the premium plans and services we offer to make your journey safer and more accessible." keywords="Towing and RSA services, Emergency RSA, 24/7 Roadside Assistance, Vehicle breakdown, Battery jumpstart, 24 hours towing service, EV towing services, premium car jumpstart service" /><div className="min-h-screen bg-gray-50"><section className="relative min-h-screen flex items-center overflow-hidden bg-primary"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20"><div className="grid lg:grid-cols-2 gap-12 items-center"><div className="space-y-8"><div className="space-y-2"><p className="text-lg font-medium text-white">24/7 On-Spot</p><h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight">Bike & Car<br />Roadside Assistance</h1></div><div className="space-y-3"><p className="text-xl text-white font-medium">Making your every ride worry-free.</p><p className="text-lg text-white">Experts in EV Repair.</p></div><Link to="/contact"><button className="bg-white text-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 hover:text-white transition-all transform hover:scale-105 shadow-xl mt-5">BOOK A RSA</button></Link><div className="space-y-4"><p className="text-lg font-semibold text-white">Popular Services</p><div className="flex flex-wrap gap-3">{e.map((i, o) => <span key={o} className={`px-4 py-2 rounded-full text-sm font-medium ${i.color}`}>{i.name}</span>)}</div></div></div><div className="relative"><div className="relative z-10"><div className="bg-white rounded-3xl p-4 shadow-2xl transform sm:rotate-12 hover:rotate-6 transition-transform duration-500 max-w-sm mx-auto"><div className="bg-gray-100 rounded-2xl p-6"><div className="grid grid-cols-2 gap-4"><div className="bg-blue-100 p-4 rounded-xl text-center"><Wrench className="w-8 h-8 text-blue-600 mx-auto mb-2" /><p className="text-xs font-medium">Repair</p></div><div className="bg-green-100 p-4 rounded-xl text-center"><Truck className="w-8 h-8 text-green-600 mx-auto mb-2" /><p className="text-xs font-medium">Towing</p></div><div className="bg-purple-100 p-4 rounded-xl text-center"><Shield className="w-8 h-8 text-purple-600 mx-auto mb-2" /><p className="text-xs font-medium">Service</p></div><div className="bg-red-100 p-4 rounded-xl text-center"><Car className="w-8 h-8 text-red-600 mx-auto mb-2" /><p className="text-xs font-medium">Inspect</p></div><div className="bg-yellow-100 p-4 rounded-xl text-center"><Users className="w-8 h-8 text-yellow-600 mx-auto mb-2" /><p className="text-xs font-medium">Expert</p></div><div className="bg-indigo-100 p-4 rounded-xl text-center"><Zap className="w-8 h-8 text-indigo-600 mx-auto mb-2" /><p className="text-xs font-medium">Fast</p></div></div><div className="mt-4 bg-destructive text-white text-center py-2 rounded-xl text-sm font-medium">Book RSA</div></div></div></div><div className="hidden sm:block absolute bottom-0 right-0 transform translate-x-4"><div className="relative"><div className="bg-white rounded-full p-8 shadow-xl"><div className="w-24 h-24 bg-destructive rounded-full flex items-center justify-center"><Wrench className="w-12 h-12 text-white" /></div></div><div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gray-800 rounded-full shadow-lg" /></div></div><div className="absolute top-10 left-10 w-4 h-4 bg-white rounded-full opacity-60" /><div className="absolute top-32 left-4 w-2 h-2 bg-white rounded-full opacity-40" /><div className="absolute bottom-32 left-8 w-3 h-3 bg-white rounded-full opacity-50" /><div className="absolute top-20 right-20 w-6 h-6 bg-white rounded-full opacity-30" /><div className="absolute top-16 right-32 transform rotate-45"><div className="w-8 h-8 bg-white rounded-sm shadow-lg flex items-center justify-center"><ArrowRight className="w-4 h-4 text-gray-600" /></div></div><svg className="absolute top-20 right-16 w-32 h-32 opacity-30" viewBox="0 0 100 100"><path d="M20,20 Q50,50 80,20" stroke="white" strokeWidth="2" strokeDasharray="5,5" fill="none" /></svg></div></div></div></section><section className="py-12 md:py-20 bg-white"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="text-center mb-12"><h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4">Trusted by Thousands</h2><p className="text-gray-600 text-base sm:text-lg">Our commitment to excellence speaks for itself</p></div><div className="grid grid-cols-2 md:grid-cols-4 gap-8">{t.map((i, o) => <div key={o} className="text-center group"><div className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300 mx-auto w-fit"><div className="text-destructive">{i.icon}</div></div><div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{i.number}</div><div className="text-primary">{i.label}</div></div>)}</div></div></section><section className="py-12 md:py-20 bg-gradient-to-br from-gray-50 to-blue-50"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="text-center mb-16"><div className="flex items-center justify-center space-x-2 mb-4"><div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" /><span className="text-primary font-semibold">OUR SERVICES</span><div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" /></div><h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">Professional Solutions</h2><p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">From emergency repairs to regular maintenance, we've got you covered with expert service you can trust.</p></div><div className="grid md:grid-cols-3 gap-8">{servicesLoading ? [0, 1, 2].map(idx => <div key={idx} className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100"><Skeleton className="w-full h-48" /><div className="p-6 space-y-3"><Skeleton className="h-6 w-2/3" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /><Skeleton className="h-5 w-28 mt-2" /></div></div>) : services.length > 0 ? services.map((i, o) => {
              const IconComp = SERVICE_ICONS[o % SERVICE_ICONS.length];
              return <Link key={i.id || o} to={`/${encodeURIComponent(i.slug)}`} className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-blue-200 block"><div className="relative overflow-hidden"><img src={i.image} alt={i.title} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" onError={ev => { ev.currentTarget.src = '/placeholder.svg'; }} /><div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" /><div className="absolute bottom-4 left-4 text-white"><IconComp className="w-8 h-8" /></div></div><div className="p-6"><h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">{i.title}</h3><p className="text-gray-600 mb-4 line-clamp-3">{i.description}</p><span className="text-primary font-semibold flex items-center space-x-2 group-hover:translate-x-2 transition-transform"><span>Learn More</span><ArrowRight className="w-4 h-4" /></span></div></Link>;
            }) : <div className="md:col-span-3 text-center py-8 text-gray-500">{servicesError ? "Unable to load services right now." : "No services available."}</div>}</div><div className="text-center mt-12"><Link to="/services" className="inline-flex items-center space-x-2 bg-destructive text-white px-8 py-3 rounded-full hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105"><span>View All Services</span><ArrowRight className="w-4 h-4" /></Link></div></div></section><section className="py-12 md:py-20"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="text-center mb-16"><h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4">What people say about us</h2><p className="text-gray-600">Read what our satisfied customers have to say about our towing services.</p></div><div className="grid md:grid-cols-3 gap-8">{testimonialsLoading ? [0, 1, 2].map(idx => <Card key={idx} className="bg-white shadow-lg"><CardContent className="p-6 space-y-4"><Skeleton className="h-5 w-28" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /><Skeleton className="h-4 w-2/3" /><Skeleton className="h-5 w-32 mt-2" /></CardContent></Card>) : testimonials.length > 0 ? testimonials.map((i, o) => <Card key={i.id || o} className="bg-white shadow-lg"><CardContent className="p-6"><div className="flex mb-4">{[...Array(i.rating || 5)].map((l, u) => <Star key={u} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}</div><p className="text-gray-600 mb-4 italic">"{i.text}"</p><div className="flex items-center gap-3">{i.image_url && <img src={i.image_url} alt={i.name} className="w-10 h-10 rounded-full object-cover shrink-0" />}<div><div className="font-semibold text-gray-900">{i.name}</div>{i.designation && <div className="text-xs text-gray-500 mt-0.5">{i.designation}</div>}</div></div></CardContent></Card>) : <div className="md:col-span-3 text-center py-8 text-gray-500">{testimonialsError?.response?.status === 401 ? "Testimonials could not be loaded (401 Unauthorized — check VITE_WEBSITE_API_TOKEN in .env)." : "No testimonials available."}</div>}</div></div></section><section className="py-12 md:py-20 bg-gray-50"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="grid lg:grid-cols-2 gap-12 items-center"><div><h2 className="text-2xl sm:text-4xl font-bold mb-6">Download Our Mobile App</h2><p className="text-gray-600 mb-8">Download our user-friendly app from the Google Play Store or App Store to explore and purchase plans with ease. Experience roadside service convenience like never before with HRA.</p><div className="flex flex-col sm:flex-row gap-4"><Button className="min-w-[160px] bg-black text-white hover:bg-gray-800"><Download className="w-5 h-5" />Customer App</Button><Button className="min-w-[160px] bg-black text-white hover:bg-gray-800"><Download className="w-5 h-5" />Provider App</Button><Button className="min-w-[160px] bg-black text-white hover:bg-gray-800"><Download className="w-5 h-5" />Agent App</Button></div></div><div className="rounded-lg h-auto py-4 md:h-96 flex items-center justify-center"><div className="text-center"><img src={apppreview} alt="HRA Mobile App Preview" className="max-h-80 w-auto mx-auto" /></div></div></div></div></section><CtaSection /><BlogSection /></div></>;
};

export default Home;
