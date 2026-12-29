import React from 'react';
import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaYoutube, FaQuora, FaPhoneAlt } from 'react-icons/fa';
import { footerlogo } from '../utils/helpers';

const Footer = () => {
  const [e, t] = React.useState(!1),
    [s, i] = React.useState(!1),
    o = React.useRef(null),
    l = React.useRef(null),
    u = [{
      id: "rsa",
      phone: "919512245678",
      message: "Hi, I need roadside assistance help",
      label: "Roadside Assistance",
      subLabel: "Emergency vehicle help",
      iconColor: "bg-red-500",
      icon: <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" /></svg>
    }, {
      id: "sales",
      phone: "919512045678",
      message: "Hi, I want to purchase policy",
      label: "Policy Purchase",
      subLabel: "WhatsApp policy services",
      iconColor: "bg-blue-500",
      icon: <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white"><path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" /></svg>
    }],
    p = [{
      id: "callrsa",
      phone: "919512245678",
      label: "Roadside Assistance",
      subLabel: "For Emergency vehicle help",
      iconColor: "bg-red-500",
      icon: <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" /></svg>
    }, {
      id: "callsales",
      phone: "919512045678",
      label: "Policy Purchase",
      subLabel: "For policy services",
      iconColor: "bg-blue-500",
      icon: <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white"><path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" /></svg>
    }];
  React.useEffect(() => {
    const S = R => {
        o.current && !o.current.contains(R.target) && t(!1);
      },
      E = R => {
        l.current && !l.current.contains(R.target) && i(!1);
      };
    return document.addEventListener("mousedown", S), document.addEventListener("mousedown", E), () => {
      document.removeEventListener("mousedown", S), document.removeEventListener("mousedown", E);
    };
  }, []);
  const f = () => {
      t(!e);
    },
    m = () => {
      i(!s);
    },
    y = S => {
      const E = encodeURIComponent(S.message),
        R = `https://wa.me/${S.phone}?text=${E}`;
      console.log(`WhatsApp option clicked: ${S.label}`), window.open(R, "_blank"), setTimeout(() => {
        t(!1);
      }, 300);
    },
    j = S => {
      encodeURIComponent(S.message);
      const E = `tel:${S.phone}`;
      window.open(E, "_self"), setTimeout(() => {
        i(!1);
      }, 300);
    },
    WhatsAppIcon = () => <svg viewBox="0 0 24 24" style={{ width: '22px', height: '22px', fill: '#ffffff' }}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.064 3.488" /></svg>;
  return <footer className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white overflow-hidden"><div className="absolute inset-0"><div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full -translate-y-48 translate-x-48" /><div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/10 rounded-full translate-y-40 -translate-x-40" /><div className="absolute top-1/2 right-1/4 w-64 h-64 bg-blue-300/10 rounded-full" /></div><div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"><div className="grid lg:grid-cols-4 gap-12"><div className="lg:col-span-1"><div className="flex items-center mb-6"><div className="text-3xl font-bold"><img src={footerlogo} alt="footer-logo" className="h-12 object-contain" /></div></div><p className="text-blue-100 mb-8 leading-relaxed">HRA is a reliable company offering 24/7 roadside assistance services across India. We offer reliable and quick roadside and towing assistance to ensure you experience safe journeys.</p></div><div className="lg:col-span-2 grid md:grid-cols-2 gap-8"><div><h3 className="font-semibold text-white mb-6 text-lg">Links</h3><div className="space-y-3 text-sm"><Link to="/about-us" className="block text-blue-100 hover:text-white transition-colors">Company</Link><Link to="/plans" className="block text-blue-100 hover:text-white transition-colors">Plans</Link><Link to="/blog" className="block text-blue-100 hover:text-white transition-colors">Blog</Link><Link to="/contact" className="block text-blue-100 hover:text-white transition-colors">Contact</Link><Link to="/privacy-policy" className="block text-blue-100 hover:text-white transition-colors">Privacy Policy</Link><Link to="/terms-and-conditions" className="block text-blue-100 hover:text-white transition-colors">Terms & Conditions</Link><Link to="/refund-policy" className="block text-blue-100 hover:text-white transition-colors">Refund Policy</Link></div></div><div><h3 className="font-semibold text-white mb-6 text-lg">Products</h3><div className="space-y-3 text-sm"><Link to="/towing-service" className="block text-blue-100 hover:text-white transition-colors">Towing</Link><Link to="/on-site-car-repair" className="block text-blue-100 hover:text-white transition-colors">Onsite Repair</Link><Link to="/tyre-puncture-repair-services" className="block text-blue-100 hover:text-white transition-colors">Tyre Problems</Link><Link to="/car-key-lockout-assistance" className="block text-blue-100 hover:text-white transition-colors">Key Problems</Link><Link to="/battery-jumpstart-service" className="block text-blue-100 hover:text-white transition-colors">Battery Problem</Link><Link to="/assistance-over-phone" className="block text-blue-100 hover:text-white transition-colors">Assistance Over Phone</Link></div><div className="mt-8"><h4 className="font-semibold text-white mb-4">Install Our App</h4><div className="space-y-2 text-sm"><Link to="https://play.google.com/store/apps/details?id=com.hindustanassistance.hindustan_rsa" className="block text-blue-100 hover:text-white transition-colors">Customer app</Link><Link to="https://play.google.com/store/apps/details?id=com.hindustanassistance.hindustan_drsa" className="block text-blue-100 hover:text-white transition-colors">Provider App</Link><Link to="https://play.google.com/store/apps/details?id=com.hindustanassistance.hindustan_partners" className="block text-blue-100 hover:text-white transition-colors">Agent App</Link></div></div></div></div><div className="lg:col-span-1"><div className="space-y-4"><div><h4 className="font-semibold text-white mb-3">Surat Branch</h4><p className="text-blue-100 text-sm leading-relaxed">Office No.106 , First Floor, 21st Century Business Centre, Ring Road, Surat-395002</p></div><div className="space-y-2 text-sm"><div className="flex items-center"><Phone className="w-4 h-4 mr-3 text-yellow-400" /><span className="text-blue-100">Roadside help: 18002121833 | 9512245678</span></div><div className="flex items-center"><Phone className="w-4 h-4 mr-3 text-yellow-400" /><span className="text-blue-100">Head Office no.: +91 261-4390007</span></div><div className="flex items-center"><Phone className="w-4 h-4 mr-3 text-yellow-400" /><span className="text-blue-100">Policy purchase: 18002121833 | 9512045678</span></div></div><div className="pt-4"><Link to="mailto:info@hindustanassistance.in" className="text-blue-100 hover:text-white text-sm">info@hindustanassistance.in</Link></div></div><div className="mt-8"><h4 className="font-semibold text-white mb-4">Social</h4><div className="flex space-x-3"><Link to="https://www.facebook.com/hindustanassistance" target="_blank"><FaFacebookF className="w-9 h-9 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white" /></Link><Link to="https://www.instagram.com/hindustan_assistance/" target="_blank"><FaInstagram className="w-9 h-9 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white" /></Link><Link to="https://twitter.com/hindustanassist" target="_blank"><FaTwitter className="w-9 h-9 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white" /></Link><Link to="https://www.linkedin.com/company/hindustan-roadside-assistance" target="_blank"><FaLinkedinIn className="w-9 h-9 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white" /></Link><Link to="https://www.youtube.com/@HINDUSTANASSISTANCE" target="_blank"><FaYoutube className="w-9 h-9 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white" /></Link><Link to="https://www.quora.com/profile/HINDUSTAN-ASSISTANCE" target="_blank"><FaQuora className="w-9 h-9 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white" /></Link></div></div></div></div><div className="border-t border-blue-500/30 mt-12 pt-8"><div className="flex flex-col md:flex-row justify-between items-center"><p className="text-blue-100 text-sm">© 2025 HRA. All rights reserved.</p><div className="flex space-x-6 mt-4 md:mt-0"><Link to="/privacy-policy" className="text-blue-100 hover:text-white text-sm transition-colors">Privacy Policy</Link><Link to="/terms-and-conditions" className="text-blue-100 hover:text-white text-sm transition-colors">Terms of Service</Link><Link to="/refund-policy" className="text-blue-100 hover:text-white text-sm transition-colors">Refund Policy</Link></div></div></div></div><div ref={o} className="fixed bottom-4 right-4 z-50"><div className={`absolute bottom-20 right-0 flex flex-col gap-4 transition-all duration-500 ease-out ${e ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-5"}`}>{u.map((S, E) => <div key={S.id} className={`flex items-center gap-3 bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-green-400 hover:scale-105 whitespace-nowrap ${e ? "animate-slideIn" : ""}`} style={{
          animationDelay: `${(E + 1) * 100}ms`,
          transform: e ? "translateX(0)" : "translateX(20px)"
        }} onClick={() => y(S)}><div className={`w-6 h-6 ${S.iconColor} rounded-full flex items-center justify-center flex-shrink-0`}>{S.icon}</div><div className="flex flex-col text-left"><span className="font-semibold text-gray-800 text-sm">{S.label}</span><span className="text-xs text-gray-500">{S.subLabel}</span></div></div>)}</div><button onClick={f} className={`w-10 h-10 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-500 relative overflow-hidden ${e ? "transform rotate-45 bg-teal-600" : ""}`} style={{
        boxShadow: "0 4px 20px rgba(37, 211, 102, 0.4)"
      }}><div><WhatsAppIcon /></div></button></div><style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slideIn {
          animation: slideIn 1s forwards;
        }
        .text-shadow {
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        @media (max-width: 768px) {
          .fixed.bottom-8.right-8 {
            bottom: .25rem;
            right: .25rem;
          }
        }
      `}</style><div ref={l} className="fixed bottom-4 left-4 z-50"><div className={`absolute bottom-20 left-0 flex flex-col gap-4 transition-all duration-500 ease-out ${s ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-5"}`}>{p.map((S, E) => <div key={S.id} className={`flex items-center gap-3 bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-green-400 hover:scale-105 whitespace-nowrap ${s ? "animate-slideIn" : ""}`} style={{
          animationDelay: `${(E + 1) * 100}ms`,
          transform: s ? "translateX(0)" : "translateX(20px)"
        }} onClick={() => j(S)}><div className={`w-6 h-6 ${S.iconColor} rounded-full flex items-center justify-center flex-shrink-0`}>{S.icon}</div><div className="flex flex-col text-left"><span className="font-semibold text-gray-800 text-sm">{S.label}</span><span className="text-xs text-gray-500">{S.subLabel}</span></div></div>)}</div><button onClick={m} className={`w-10 h-10 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-500 relative overflow-hidden ${s ? "transform rotate-45 bg-teal-600" : ""}`} style={{
        boxShadow: "0 4px 20px rgba(37, 211, 102, 0.4)"
      }}><div><FaPhoneAlt /></div></button></div></footer>;
};

export default Footer;
