import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  FileText,
  Wrench,
  Newspaper,
  HelpCircle,
  Briefcase,
  Shield,
  LayoutGrid,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { websiteApi, endpoints } from '../api/client';

const STATIC_PAGES = [
  {
    title: 'Home',
    desc: '24/7 Bike & Car Roadside Assistance, Flatbed Towing & Mobile App',
    path: '/',
    keywords:
      'home rsa roadside assistance bike car ev breakdown recovery flatbed towing battery jumpstart fuel delivery key lockout mobile app customer app provider app agent app google play app store 1800 212 1833',
  },
  {
    title: 'About Us',
    desc: 'About Hindustan Roadside Assistance, Mission, Vision, Marquee Clients & Spotlights',
    path: '/about-us',
    keywords:
      'about company mission vision competitive advantage marquee clients valued partners spotlights mobile app download qr code surat gujarat india',
  },
  {
    title: 'Services',
    desc: 'All towing & roadside assistance services across India',
    path: '/services',
    keywords:
      'towing repair battery jumpstart tyre puncture fuel delivery wrong fuel key lockout phone assistance taxi hotel accommodation hospital ambulance',
  },
  {
    title: 'RSA Plans',
    desc: 'Compare and buy roadside assistance plans & General Conditions',
    path: '/plans',
    keywords:
      'plans pricing buy membership car bike two wheeler four wheeler general conditions cooling period 7 days 7 years arbitration surat cancellation refund table non covered events special exclusions',
  },
  {
    title: 'Gallery',
    desc: 'Photos of our 24/7 towing fleet, service partners & team',
    path: '/gallery',
    keywords: 'gallery photos images fleet towing team office service network',
  },
  {
    title: 'Spotlights',
    desc: 'Spotlight videos, stories & innovation at Hindustan Assistance',
    path: '/spotlights',
    keywords: 'spotlights videos watch tech tomorrow innovation road warriors',
  },
  {
    title: 'Blog',
    desc: 'Roadside safety tips, guides & articles',
    path: '/blog',
    keywords: 'blog articles stories tips monsoon winter car inspection',
  },
  {
    title: 'News & Updates',
    desc: 'Company announcements and service updates',
    path: '/news',
    keywords: 'news updates announcements ecosystem',
  },
  {
    title: 'Claims',
    desc: 'Submit your claim & claim helpline details',
    path: '/claims',
    keywords: 'claim notification reimbursement accidental fir police clearance',
  },
  {
    title: 'FAQs & Help Center',
    desc: 'Frequently asked questions by category',
    path: '/faq',
    keywords: 'faq help questions support answers',
  },
  {
    title: 'Service Network',
    desc: 'Find authorised service providers & mechanics near you',
    path: '/service-network',
    keywords: 'network providers mechanics garages city state india',
  },
  {
    title: 'Join Network',
    desc: 'Partner with Hindustan Assistance as a service provider',
    path: '/join-network',
    keywords: 'partner provider agent join network vendor workshop',
  },
  {
    title: 'Support / Contact Us',
    desc: 'Surat branch address, 24/7 phone helpline & contact form',
    path: '/contact',
    keywords:
      'contact support phone email surat 18002121833 1800 212 1833 0261-4390007 9512245678 ring road world trade centre',
  },
  {
    title: 'RSA Cost Calculator',
    desc: 'Calculate towing, taxi & repair cost',
    path: '/rsa-calculator',
    keywords: 'calculator cost price estimate towing distance',
  },
  {
    title: 'Career',
    desc: 'Explore open job positions at HRA',
    path: '/career',
    keywords: 'career jobs hiring openings vacancy apply',
  },
  {
    title: '24/7 Roadside Assistance India',
    desc: 'Pan-India breakdown & towing coverage',
    path: '/breakdown-towing-services-india',
    keywords: 'india breakdown towing landing emergency highway',
  },
  {
    title: 'My Account',
    desc: 'View your active plans, orders and profile',
    path: '/my-account',
    keywords: 'account profile my plans orders login',
  },
  {
    title: 'Privacy Policy',
    desc: 'Privacy and data protection policy',
    path: '/privacy-policy',
    keywords: 'privacy policy personal information data',
  },
  {
    title: 'Terms & Conditions',
    desc: 'Program terms, conditions & exclusions',
    path: '/terms-and-conditions',
    keywords: 'terms conditions definitions coverage disclaimer',
  },
  {
    title: 'Refund Policy',
    desc: 'Cancellation and refund schedule',
    path: '/refund-policy',
    keywords: 'refund cancellation policy pro-rata',
  },
];

const SITE_SECTIONS = [
  {
    title: 'Download Mobile App (Customer, Provider & Agent)',
    desc: 'Download our mobile app from Google Play Store or App Store to book & track roadside assistance.',
    path: '/',
    keywords: 'mobile app download google play store app store qr code customer app provider app agent app android ios',
  },
  {
    title: 'How Roadside Rescue Works (3 Steps)',
    desc: 'Call 1800 212 1833, nearest GPS partner dispatched, back on the road safely.',
    path: '/',
    keywords: 'how it works 3 steps gps dispatch toll free 1800 212 1833',
  },
  {
    title: 'Our Marquee Clients & Valued Partners',
    desc: 'Strategic partnerships with India’s leading automotive, EV, and insurance brands.',
    path: '/about-us',
    keywords: 'marquee clients valued partners brands mobility ecosystem',
  },
  {
    title: 'General Conditions & Arbitration (Plans)',
    desc: '18 General Conditions, 7-day cooling period, 7-year vehicle age limit, non-covered events, cancellation table & Surat jurisdiction.',
    path: '/plans',
    keywords:
      'general conditions un-located unattended off road repair labour excessive usage cooling period 7 days 7 years call centre non covered events special exclusions inter border accidental handover refusal cancellation arbitration surat',
  },
  {
    title: '24/7 Emergency Helpline & Surat Head Office',
    desc: 'Roadside help: 18002121833 | 9512245678 • Policy purchase: 9512045678 • Head Office: +91 261-4390007 • info@hindustanassistance.in',
    path: '/contact',
    keywords: 'helpline toll free 18002121833 1800 212 1833 0261-4390007 261-4390007 9512245678 9512045678 info@hindustanassistance.in surat branch office address ring road 395002 21st century business centre',
  },
];

function matchesAllTokens(text, qLower) {
  const haystack = String(text || '').toLowerCase();
  const tokens = qLower.split(/\s+/).filter(Boolean);
  return tokens.every((t) => haystack.includes(t));
}

const TYPE_META = {
  page: { label: 'Pages & Sections', icon: LayoutGrid, color: 'text-blue-600 bg-blue-50' },
  onpage: { label: 'On This Page', icon: Search, color: 'text-green-700 bg-green-50' },
  service: { label: 'Services', icon: Wrench, color: 'text-indigo-600 bg-indigo-50' },
  plan: { label: 'Plans', icon: Shield, color: 'text-emerald-600 bg-emerald-50' },
  blog: { label: 'Blogs', icon: FileText, color: 'text-purple-600 bg-purple-50' },
  news: { label: 'News', icon: Newspaper, color: 'text-amber-600 bg-amber-50' },
  career: { label: 'Careers', icon: Briefcase, color: 'text-rose-600 bg-rose-50' },
  faq: { label: 'FAQs', icon: HelpCircle, color: 'text-teal-600 bg-teal-50' },
};

function stripHtml(html) {
  if (!html) return '';
  return String(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function extractRows(resData) {
  if (Array.isArray(resData)) return resData;
  if (Array.isArray(resData?.data)) return resData.data;
  if (Array.isArray(resData?.results)) return resData.results;
  return [];
}

export default function GlobalSearch({ open, onClose }) {
  const navigate = useNavigate();
  const inputRef = React.useRef(null);
  const [query, setQuery] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [apiResults, setApiResults] = React.useState([]);

  React.useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setApiResults([]);
    }
  }, [open]);

  React.useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const pageMatches = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STATIC_PAGES.slice(0, 6).map((p) => ({ type: 'page', title: p.title, desc: p.desc, path: p.path }));

    const pages = STATIC_PAGES.filter((p) =>
      matchesAllTokens(`${p.title} ${p.desc} ${p.keywords}`, q)
    ).map((p) => ({ type: 'page', title: p.title, desc: p.desc, path: p.path }));

    const sections = SITE_SECTIONS.filter((s) =>
      matchesAllTokens(`${s.title} ${s.desc} ${s.keywords}`, q)
    ).map((s) => ({ type: 'page', title: s.title, desc: s.desc, path: s.path }));

    // Scan all visible text on the current page (headings, paragraphs, links, footer, tables, etc.)
    const onPageMatches = [];
    if (open && q.length >= 2 && typeof document !== 'undefined') {
      const seenTexts = new Set();
      const candidates = document.querySelectorAll('h1, h2, h3, h4, p, li, a, td, th, span, button');
      for (const el of candidates) {
        if (el.closest('[data-global-search-modal]')) continue;
        if (el.tagName === 'SPAN' && el.children.length > 0) continue;
        const text = (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
        if (!text || text.length < 3 || text.length > 260) continue;
        if (!matchesAllTokens(text, q)) continue;
        const key = text.toLowerCase();
        if (seenTexts.has(key)) continue;
        seenTexts.add(key);

        const sectionEl = el.closest('section, footer');
        const sectionHeading = sectionEl?.querySelector('h1, h2, h3')?.innerText?.trim();
        onPageMatches.push({
          type: 'onpage',
          title: text.length > 85 ? `${text.slice(0, 85)}...` : text,
          desc: sectionHeading ? `Found in "${sectionHeading}" on this page` : el.closest('footer') ? 'Found in Footer on this page' : 'Found on this page',
          element: el,
        });
        if (onPageMatches.length >= 8) break;
      }
    }

    return [...onPageMatches, ...sections, ...pages];
  }, [query, open]);

  React.useEffect(() => {
    const q = query.trim();
    if (!open || q.length < 2) {
      setApiResults([]);
      setLoading(false);
      return;
    }

    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      const qLower = q.toLowerCase();

      const [servicesRes, blogsRes, newsRes, careersRes, faqsRes, plansRes, spotlightsRes] = await Promise.allSettled([
        websiteApi.get(endpoints.services()),
        websiteApi.get(endpoints.blogs(), { params: { search: q, page: 1 } }),
        websiteApi.get(endpoints.news(), { params: { search: q, limit: 8, page: 1 } }),
        websiteApi.get(endpoints.careers()),
        websiteApi.get(endpoints.faqs(), { params: { search: q } }),
        websiteApi.get(endpoints.plans()),
        websiteApi.get(endpoints.spotlights()),
      ]);

      if (!active) return;
      const collected = [];

      if (servicesRes.status === 'fulfilled') {
        extractRows(servicesRes.value.data)
          .filter((item) => {
            const name = item.serviceName || item.title || item.name || '';
            const desc = stripHtml(item.description || item.summary || '');
            return name.toLowerCase().includes(qLower) || desc.toLowerCase().includes(qLower);
          })
          .slice(0, 5)
          .forEach((item) => {
            const title = item.serviceName || item.title || item.name || 'Service';
            const slug = item.slug || title.toLowerCase().replace(/\s+/g, '-');
            collected.push({
              type: 'service',
              title,
              desc: stripHtml(item.description || item.summary || ''),
              path: `/${encodeURIComponent(slug)}`,
            });
          });
      }

      if (plansRes.status === 'fulfilled') {
        extractRows(plansRes.value.data)
          .filter((item) => {
            const title = item.title || item.name || '';
            const desc = stripHtml(item.description || item.subtitle || '');
            return matchesAllTokens(`${title} ${desc}`, qLower);
          })
          .slice(0, 4)
          .forEach((item) => {
            collected.push({
              type: 'plan',
              title: item.title || item.name || 'Plan',
              desc: stripHtml(item.description || item.subtitle || 'View RSA plan details and pricing'),
              path: '/plans',
            });
          });
      }

      if (spotlightsRes.status === 'fulfilled') {
        extractRows(spotlightsRes.value.data)
          .filter((item) => {
            const title = item.title || '';
            const desc = stripHtml(item.description || '');
            const cat = item.category || '';
            return matchesAllTokens(`${title} ${desc} ${cat}`, qLower);
          })
          .slice(0, 4)
          .forEach((item) => {
            collected.push({
              type: 'news',
              title: item.title || 'Spotlight',
              desc: stripHtml(item.description || ''),
              path: '/spotlights',
            });
          });
      }

      if (blogsRes.status === 'fulfilled') {
        extractRows(blogsRes.value.data)
          .filter((item) => {
            const title = item.title || '';
            const desc = stripHtml(item.short_description || item.description || '');
            return title.toLowerCase().includes(qLower) || desc.toLowerCase().includes(qLower);
          })
          .slice(0, 5)
          .forEach((item) => {
            collected.push({
              type: 'blog',
              title: item.title || 'Blog',
              desc: stripHtml(item.short_description || item.description || ''),
              path: item.website_path || item.seo_url || `/blog/${item.slug}`,
            });
          });
      }

      if (newsRes.status === 'fulfilled') {
        extractRows(newsRes.value.data)
          .filter((item) => {
            const title = item.title || '';
            const desc = stripHtml(item.short_description || item.description || '');
            return title.toLowerCase().includes(qLower) || desc.toLowerCase().includes(qLower);
          })
          .slice(0, 5)
          .forEach((item) => {
            collected.push({
              type: 'news',
              title: item.title || 'News',
              desc: stripHtml(item.short_description || item.description || ''),
              path: item.website_path || item.seo_url || `/news/${item.slug || item.id}`,
            });
          });
      }

      if (careersRes.status === 'fulfilled') {
        extractRows(careersRes.value.data)
          .filter((item) => {
            const title = item.title || item.position || '';
            const desc = stripHtml(item.short_description || '');
            return title.toLowerCase().includes(qLower) || desc.toLowerCase().includes(qLower);
          })
          .slice(0, 4)
          .forEach((item) => {
            collected.push({
              type: 'career',
              title: item.title || item.position || 'Job Opening',
              desc: stripHtml(item.short_description || item.experience || ''),
              path: `/job-details/${item.slug || item.id}`,
            });
          });
      }

      if (faqsRes.status === 'fulfilled') {
        const faqPayload = faqsRes.value.data || {};
        const flatFaqs = Array.isArray(faqPayload.faqs)
          ? faqPayload.faqs
          : Array.isArray(faqPayload.data)
            ? faqPayload.data.flatMap((g) => g.faqs || [])
            : [];
        flatFaqs
          .filter((item) => {
            const question = item.question || '';
            const answer = stripHtml(item.answer || '');
            return question.toLowerCase().includes(qLower) || answer.toLowerCase().includes(qLower);
          })
          .slice(0, 4)
          .forEach((item) => {
            collected.push({
              type: 'faq',
              title: item.question || 'FAQ',
              desc: stripHtml(item.answer || ''),
              path: '/faq',
            });
          });
      }

      setApiResults(collected);
      setLoading(false);
    }, 300);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, open]);

  if (!open) return null;

  const allResults = [...pageMatches, ...apiResults];

  const handleSelect = (item) => {
    onClose();
    if (item.element && document.contains(item.element)) {
      const targetEl = item.element;
      setTimeout(() => {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const prevOutline = targetEl.style.outline;
        const prevBg = targetEl.style.backgroundColor;
        const prevRadius = targetEl.style.borderRadius;
        targetEl.style.outline = '3px solid #f59e0b';
        targetEl.style.backgroundColor = 'rgba(254, 243, 199, 0.45)';
        targetEl.style.borderRadius = '6px';
        setTimeout(() => {
          targetEl.style.outline = prevOutline;
          targetEl.style.backgroundColor = prevBg;
          targetEl.style.borderRadius = prevRadius;
        }, 2200);
      }, 80);
      return;
    }
    if (item.path) navigate(item.path);
  };

  return (
    <div
      data-global-search-modal="true"
      className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center border-b border-gray-200 px-4 py-3 gap-3">
          <Search className="w-5 h-5 text-gray-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, services, plans, blogs, news, FAQs, jobs..."
            className="w-full text-sm sm:text-base text-gray-900 bg-transparent focus:outline-none"
          />
          {loading && <Loader2 className="w-4 h-4 text-primary animate-spin shrink-0" />}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1.5">
          {!query.trim() && (
            <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Quick Pages
            </p>
          )}

          {allResults.length > 0 ? (
            allResults.map((item, idx) => {
              const meta = TYPE_META[item.type] || TYPE_META.page;
              const Icon = meta.icon;
              return (
                <button
                  key={`${item.type}-${item.path}-${idx}`}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className="w-full text-left flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${meta.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-gray-900 truncate">{item.title}</span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 shrink-0">
                        {meta.label}
                      </span>
                    </div>
                    {item.desc && <p className="text-xs text-gray-500 truncate mt-0.5">{item.desc}</p>}
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-primary shrink-0" />
                </button>
              );
            })
          ) : (
            <div className="py-10 text-center text-sm text-gray-500">
              {loading ? 'Searching across website...' : `No results found for "${query}"`}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
