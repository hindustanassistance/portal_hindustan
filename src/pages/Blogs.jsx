import React from 'react';
import { Link } from 'react-router-dom';
import { Filter as Funnel, X, MapPin, Tag, Search, Calendar, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '../components/ui';
import { websiteApi, endpoints } from '../api/client';
import { formatDate } from '../utils/helpers';
import { useBlogs } from '../context/BlogContext';
import Head from '../components/Head';

export default function Blogs() {
  const {
      blogs: e,
      pagination: t,
      loading: s,
      loadBlogs: i
    } = useBlogs(),
    [o, l] = React.useState(!1),
    [u, p] = React.useState({
      state: "",
      city: "",
      area: "",
      category: "",
      tag: "",
      search: "",
      page: 1
    }),
    [f, m] = React.useState([]),
    [y, j] = React.useState([]),
    [b, S] = React.useState([]),
    [E, R] = React.useState([]),
    [_, A] = React.useState([]);
  React.useEffect(() => {
    websiteApi.get(endpoints.locations()).then(F => {
      const rows = Array.isArray(F.data?.data) ? F.data.data : [];
      m(rows.map(r => ({
        id: r.id,
        name: r.title || r.name,
        slug: r.slug,
        cities: Array.isArray(r.cities) ? r.cities.map(c => ({ id: c.id, name: c.title || c.name, slug: c.slug })) : []
      })));
    }).catch(() => m([]));
    websiteApi.get(endpoints.blogCategories()).then(F => {
      const rows = Array.isArray(F.data?.data) ? F.data.data : [];
      R(rows.map(c => ({ id: c.id, name: c.title || c.name, slug: c.slug })));
    }).catch(() => R([]));
    websiteApi.get(endpoints.blogTags()).then(F => {
      const rows = Array.isArray(F.data?.data) ? F.data.data : [];
      A(rows.map((t, idx) => ({ id: t.slug || t.tag || idx, name: t.tag || t.name, slug: t.slug || t.tag })));
    }).catch(() => A([]));
  }, []), React.useEffect(() => {
    if (!u.state) {
      j([]), S([]);
      return;
    }
    const matched = f.find(st => st.slug === u.state || String(st.id) === String(u.state));
    j(matched?.cities || []), S([]);
  }, [u.state, f]), React.useEffect(() => {
    S([]);
  }, [u.city]), React.useEffect(() => {
    i(u);
  }, [u]);
  const N = (F, V) => {
      p(K => {
        const he = {
          ...K,
          [F]: V,
          page: 1
        };
        return F === "state" && !V && (he.city = "", he.area = ""), F === "city" && !V && (he.area = ""), he;
      });
    },
    k = F => {
      p(V => ({
        ...V,
        page: F === "next" ? V.page + 1 : V.page - 1
      }));
    },
    T = () => {
      p({
        state: "",
        city: "",
        area: "",
        category: "",
        tag: "",
        search: "",
        page: 1
      });
    },
    P = u.state || u.city || u.area || u.category || u.tag || u.search,
    D = [u.state, u.city, u.area, u.category, u.tag, u.search].filter(Boolean).length;
  return <><Head title="Blogs" /><style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&display=swap');

        .blog-page {
          --primary: #2563eb;
          --primary-dark: #1e40af;
          --secondary: #f59e0b;
          --text-dark: #0f172a;
          --text-light: #64748b;
          --bg-light: #f8fafc;
          --border: #e2e8f0;
          --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
          --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
          --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
          --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
          font-family: 'DM Sans', sans-serif;
        }

        .blog-page h1, .blog-page h2, .blog-page h3 {

        }

        .hero-gradient {
          background: linear-gradient(135deg, #044C90 0%, #044C90 100%);
          position: relative;
          overflow: hidden;
        }

        .hero-gradient::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          animation: bgMove 20s linear infinite;
        }

        @keyframes bgMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .stagger-1 { animation-delay: 0.1s; }
        .stagger-2 { animation-delay: 0.2s; }
        .stagger-3 { animation-delay: 0.3s; }
        .stagger-4 { animation-delay: 0.4s; }

        .filter-card {
          backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.95);
        }

        .blog-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .blog-card:hover {
          transform: translateY(-8px);
        }

        .blog-card-image {
          position: relative;
          overflow: hidden;
        }

        .blog-card-image::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.7) 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .blog-card:hover .blog-card-image::after {
          opacity: 1;
        }

        .filter-chip {
          position: relative;
          overflow: hidden;
        }

        .filter-chip::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, transparent, rgba(255,255,255,0.2));
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .filter-chip:hover::before {
          opacity: 1;
        }

        .shimmer {
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }

        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        .category-badge {
          position: relative;
          z-index: 1;
        }

        .category-badge::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: inherit;
          padding: 2px;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .category-badge:hover::before {
          opacity: 1;
        }

        select:focus, input:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }

        @media (max-width: 1024px) {
          .mobile-filter-drawer {
            animation: slideUp 0.3s ease-out;
          }

          @keyframes slideUp {
            from {
              transform: translateY(100%);
            }
            to {
              transform: translateY(0);
            }
          }
        }

        .pagination-btn {
          position: relative;
          overflow: hidden;
        }

        .pagination-btn::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }

        .pagination-btn:hover::before {
          width: 300px;
          height: 300px;
        }
      `}</style><div className="blog-page min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/20"><div className="hero-gradient text-white relative"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative z-10"><div className="text-center max-w-3xl mx-auto"><h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 sm:mb-6 animate-fadeIn leading-tight">Discover Stories That Inspire</h1><p className="text-lg sm:text-xl text-white/90 animate-fadeIn stagger-1 leading-relaxed">Explore our curated collection of insights, ideas, and inspiration</p></div></div><div className="absolute bottom-0 left-0 right-0"><svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full"><path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="rgb(248, 250, 252)" /></svg></div></div><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 -mt-8"><div className="lg:hidden mb-6 animate-fadeIn stagger-2"><button onClick={() => l(!o)} className="w-full flex items-center justify-between gap-3 px-5 py-4 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"><div className="flex items-center gap-3"><div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg"><Funnel className="w-5 h-5 text-white" /></div><span className="font-semibold text-gray-900">Filters & Search</span></div>{D > 0 && <span className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-sm px-3 py-1 rounded-full font-medium">{D}</span>}</button></div><div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10"><aside className={`
              lg:col-span-3
              ${o ? "block" : "hidden lg:block"}
              fixed lg:static inset-0 z-50 lg:z-auto
              bg-gray-900/50 lg:bg-transparent
              backdrop-blur-sm lg:backdrop-blur-none
            `}><div className={`
                mobile-filter-drawer
                absolute lg:static bottom-0 inset-x-0 lg:inset-auto
                bg-white lg:bg-transparent
                rounded-t-3xl lg:rounded-none
                max-h-[85vh] lg:max-h-none
                overflow-y-auto lg:overflow-visible
                p-6 lg:p-0
                shadow-2xl lg:shadow-none
              `}><div className="lg:hidden flex justify-between items-center mb-6 pb-4 border-b border-gray-200"><div><h2 className="text-2xl font-bold text-gray-900 mb-1">Filters</h2><p className="text-sm text-gray-500">Refine your search</p></div><button onClick={() => l(!1)} className="p-2 hover:bg-gray-100 rounded-xl transition-colors"><X className="w-6 h-6" /></button></div><div className="space-y-6 lg:space-y-8">{P && <div className="animate-fadeIn"><button onClick={T} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-red-50 text-red-600 hover:bg-red-100 font-medium rounded-xl transition-all duration-300 border border-red-200"><X className="w-4 h-4" />Clear all filters</button></div>}<div className="filter-card rounded-2xl p-5 lg:p-6 shadow-md border border-gray-100"><div className="flex items-center gap-3 mb-5"><div className="p-2 bg-blue-100 rounded-lg"><MapPin className="w-5 h-5 text-blue-600" /></div><h3 className="font-bold text-xl text-gray-900">Location</h3></div><div className="space-y-3"><select value={u.state} onChange={F => N("state", F.target.value)} className="w-full border-2 border-gray-200 bg-white p-3 rounded-xl font-medium text-gray-700 transition-all duration-300 hover:border-blue-300"><option value="">All States</option>{f.map(F => <option key={F.id} value={F.slug}>{F.name}</option>)}</select>{y.length > 0 && <select value={u.city} onChange={F => N("city", F.target.value)} className="w-full border-2 border-gray-200 bg-white p-3 rounded-xl font-medium text-gray-700 transition-all duration-300 hover:border-blue-300 animate-fadeIn"><option value="">All Cities</option>{y.map(F => <option key={F.id} value={F.slug}>{F.name}</option>)}</select>}{b.length > 0 && <select value={u.area} onChange={F => N("area", F.target.value)} className="w-full border-2 border-gray-200 bg-white p-3 rounded-xl font-medium text-gray-700 transition-all duration-300 hover:border-blue-300 animate-fadeIn"><option value="">All Areas</option>{b.map(F => <option key={F.id} value={F.slug}>{F.name}</option>)}</select>}</div></div><div className="filter-card rounded-2xl p-5 lg:p-6 shadow-md border border-gray-100"><div className="flex items-center gap-3 mb-5"><div className="p-2 bg-purple-100 rounded-lg"><Tag className="w-5 h-5 text-purple-600" /></div><h3 className="font-bold text-xl text-gray-900">Categories</h3></div><div className="space-y-2">{E.map(F => <div key={F.id} onClick={() => N("category", F.slug)} className={`
                            category-badge cursor-pointer px-4 py-3 rounded-xl transition-all duration-300 font-medium
                            ${u.category === F.slug ? "bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg scale-105" : "bg-gray-50 hover:bg-gray-100 text-gray-700 hover:shadow-md"}
                          `}>{F.name}</div>)}</div></div><div className="filter-card rounded-2xl p-5 lg:p-6 shadow-md border border-gray-100"><div className="flex items-center gap-3 mb-5"><div className="p-2 bg-amber-100 rounded-lg"><Tag className="w-5 h-5 text-amber-600" /></div><h3 className="font-bold text-xl text-gray-900">Tags</h3></div><div className="flex flex-wrap gap-2">{_.map(F => <span key={F.id} onClick={() => N("tag", F.slug)} className={`
                            filter-chip px-4 py-2 rounded-full cursor-pointer transition-all duration-300 text-sm font-semibold
                            ${u.tag === F.slug ? "bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg scale-105" : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md"}
                          `}>{F.name}</span>)}</div></div><div className="lg:hidden sticky bottom-0 left-0 right-0 bg-white pt-4 -mx-6 px-6 pb-2 border-t border-gray-200"><button onClick={() => l(!1)} className="w-full bg-gradient-to-br from-blue-500 to-purple-600 text-white px-6 py-4 rounded-2xl font-bold hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">View Results</button></div></div></div></aside><main className="lg:col-span-9">{s ? <div className="flex items-center justify-center py-32"><div className="text-center"><div className="relative w-20 h-20 mx-auto mb-6"><div className="absolute inset-0 border-4 border-blue-200 rounded-full" /><div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin" /></div><p className="text-lg font-medium text-gray-600">Loading amazing content...</p></div></div> : e.length === 0 ? <div className="text-center py-32 animate-fadeIn"><div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center"><Search className="w-12 h-12 text-gray-400" /></div><h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">No Stories Found</h3><p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">Try adjusting your filters to discover more content</p>{P && <button onClick={T} className="px-8 py-3 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-xl transition-all duration-300 font-semibold transform hover:scale-105">Clear All Filters</button>}</div> : <><div className="mb-8 flex items-center justify-between animate-fadeIn"><div><p className="text-gray-600 text-lg"><span className="font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">{t.count}</span><span className="ml-2">inspiring {t.count === 1 ? "story" : "stories"}</span></p></div></div><div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 mb-12">{e.map((F, V) => <Link key={F.id} to={F.website_path || F.seo_url || `/blog/${F.slug}`} className="group animate-fadeIn" style={{
                  animationDelay: `${V * .1}s`
                }}><Card className="blog-card h-full overflow-hidden border-0 shadow-lg hover:shadow-2xl rounded-2xl bg-white"><div className="blog-card-image relative overflow-hidden aspect-video"><img src={F.image_url || F.banner_image_url || "/assets/images/about.webp"} alt={F.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" /><div className="absolute top-4 left-4 z-10"><div className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 shadow-lg">{F.category?.title || (typeof F.category === "string" ? F.category : "Article")}</div></div></div><CardContent className="p-6 lg:p-7"><h3 className="text-xl sm:text-2xl font-bold mb-3 text-gray-900 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300 line-clamp-2 leading-tight">{F.title}</h3><p className="text-gray-600 mb-5 line-clamp-3 text-base leading-relaxed">{F.short_description || F.description}</p><div className="flex items-center justify-between"><div className="flex items-center text-sm text-gray-500"><Calendar className="w-4 h-4 mr-2 flex-shrink-0" /><span className="font-medium">{F.published_date_formatted || formatDate(F.published_at || F.post_date)}</span></div><div className="flex items-center text-blue-600 font-bold text-sm group-hover:gap-3 transition-all duration-300"><span>Read More</span><ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" /></div></div></CardContent></Card></Link>)}</div>{(t.previous || t.next) && <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 animate-fadeIn">{t.previous && <button onClick={() => k("prev")} className="pagination-btn w-full sm:w-auto px-8 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 font-semibold shadow-md hover:shadow-lg relative z-10">← Previous</button>}<div className="px-6 py-3 bg-gradient-to-br from-blue-100 to-purple-100 text-transparent bg-clip-text font-bold text-lg rounded-xl">Page {u.page}</div>{t.next && <button onClick={() => k("next")} className="pagination-btn w-full sm:w-auto px-8 py-3 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-xl transition-all duration-300 font-semibold shadow-lg transform hover:scale-105 relative z-10">Next →</button>}</div>}</>}</main></div></div></div></>;
}
