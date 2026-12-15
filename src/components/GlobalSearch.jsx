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
  { title: 'Home', desc: '24/7 Bike & Car Roadside Assistance', path: '/', keywords: 'home rsa roadside assistance' },
  { title: 'About Us', desc: 'About Hindustan Roadside Assistance', path: '/about-us', keywords: 'about company mission vision' },
  { title: 'Services', desc: 'All towing & roadside assistance services', path: '/services', keywords: 'towing repair battery puncture fuel key' },
  { title: 'RSA Plans', desc: 'Compare and buy roadside assistance plans', path: '/plans', keywords: 'plans pricing buy membership car bike' },
  { title: 'Blog', desc: 'Roadside safety tips, guides & articles', path: '/blog', keywords: 'blog articles stories' },
  { title: 'News & Updates', desc: 'Company announcements and service updates', path: '/news', keywords: 'news updates announcements' },
  { title: 'Claims', desc: 'Submit your claim & claim helpline details', path: '/claims', keywords: 'claim notification reimbursement' },
  { title: 'FAQs & Help Center', desc: 'Frequently asked questions by category', path: '/faq', keywords: 'faq help questions support' },
  { title: 'Join Network', desc: 'Partner with Hindustan Assistance', path: '/join-network', keywords: 'partner provider agent join network' },
  { title: 'Support / Contact Us', desc: 'Surat branch address, phone & contact form', path: '/contact', keywords: 'contact support phone email surat' },
  { title: 'RSA Cost Calculator', desc: 'Calculate towing, taxi & repair cost', path: '/rsa-calculator', keywords: 'calculator cost price estimate' },
  { title: 'Career', desc: 'Explore open job positions at HRA', path: '/career', keywords: 'career jobs hiring openings' },
  { title: '24/7 Roadside Assistance India', desc: 'Pan-India breakdown & towing coverage', path: '/breakdown-towing-services-india', keywords: 'india breakdown towing landing' },
  { title: 'My Account', desc: 'View your active plans and profile', path: '/my-account', keywords: 'account profile my plans' },
  { title: 'Privacy Policy', desc: 'Privacy and data protection policy', path: '/privacy-policy', keywords: 'privacy policy' },
  { title: 'Terms & Conditions', desc: 'Program terms, conditions & exclusions', path: '/terms-and-conditions', keywords: 'terms conditions' },
  { title: 'Refund Policy', desc: 'Cancellation and refund schedule', path: '/refund-policy', keywords: 'refund cancellation policy' },
];

const TYPE_META = {
  page: { label: 'Pages', icon: LayoutGrid, color: 'text-blue-600 bg-blue-50' },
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
    return STATIC_PAGES.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.keywords.toLowerCase().includes(q)
    ).map((p) => ({ type: 'page', title: p.title, desc: p.desc, path: p.path }));
  }, [query]);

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

      const [servicesRes, blogsRes, newsRes, careersRes, faqsRes, plansRes] = await Promise.allSettled([
        websiteApi.get(endpoints.services()),
        websiteApi.get(endpoints.blogs(), { params: { search: q, page: 1 } }),
        websiteApi.get(endpoints.news(), { params: { search: q, limit: 8, page: 1 } }),
        websiteApi.get(endpoints.careers()),
        websiteApi.get(endpoints.faqs(), { params: { search: q } }),
        websiteApi.get(endpoints.plans()),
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
            return title.toLowerCase().includes(qLower);
          })
          .slice(0, 4)
          .forEach((item) => {
            collected.push({
              type: 'plan',
              title: item.title || item.name || 'Plan',
              desc: 'View RSA plan details and pricing',
              path: '/plans',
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

  const handleSelect = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <div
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
                  onClick={() => handleSelect(item.path)}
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
