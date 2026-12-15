import React from 'react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent, Skeleton } from '../components/ui';
import { Banner } from '../data/landingData';
import { websiteApi, endpoints } from '../api/client';
import Head from '../components/Head';

function normalizeFaqGroups(payload) {
  const grouped = Array.isArray(payload?.data) ? payload.data : [];
  if (grouped.length > 0) {
    return grouped
      .map((group, idx) => {
        const items = Array.isArray(group.faqs)
          ? group.faqs
          : Array.isArray(group.items)
            ? group.items
            : Array.isArray(group.questions)
              ? group.questions
              : [];
        const label =
          group.title || group.name || group.label || group.category_name || group.service_category?.title || 'General';
        const id = String(group.slug || group.id || group.service_category_id || `cat-${idx}`);
        return { id, label, items };
      })
      .filter((g) => g.items.length > 0);
  }

  const flat = Array.isArray(payload?.faqs) ? payload.faqs : Array.isArray(payload) ? payload : [];
  if (flat.length === 0) return [];

  const map = new Map();
  flat.forEach((faq) => {
    const label = faq.category_name || faq.service_category?.title || faq.category?.title || 'General';
    const id = String(faq.category_slug || faq.service_category?.slug || faq.service_category_id || label.toLowerCase().replace(/\s+/g, '-'));
    if (!map.has(id)) map.set(id, { id, label, items: [] });
    map.get(id).items.push(faq);
  });
  return Array.from(map.values());
}

export default function FAQ() {
  const [categories, setCategories] = React.useState([]);
  const [selectedCategory, setSelectedCategory] = React.useState('all');
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    websiteApi
      .get(endpoints.faqs())
      .then((res) => {
        if (!active) return;
        setCategories(normalizeFaqGroups(res.data));
      })
      .catch((err) => {
        console.error('Error fetching FAQs:', err);
        if (active) {
          setError(err);
          setCategories([]);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const visibleCategories =
    selectedCategory === 'all'
      ? categories
      : categories.filter((cat) => cat.id === selectedCategory);

  return (
    <>
      <Head
        title="FAQs & Help Center - Hindustan Assistance"
        description="Browse answers by category or view all questions about Hindustan Assistance services."
      />
      <div className="min-h-screen bg-gray-50">
        <Banner img="/assets/images/plans-banner.webp" content="FAQs & Help Center" />

        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="text-center mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-destructive mb-2">Support</p>
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-3">Frequently Asked Questions</h2>
            <p className="text-sm sm:text-base text-gray-500 max-w-xl mx-auto">
              Browse answers by category or view all questions about Hindustan Assistance services.
            </p>
          </div>

          {loading ? (
            <div className="space-y-4">
              <div className="flex justify-center gap-2 mb-6">
                {[0, 1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-8 w-28 rounded-full" />
                ))}
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
                {[0, 1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-10 w-full" />
                ))}
              </div>
            </div>
          ) : categories.length > 0 ? (
            <>
              <div className="flex flex-wrap justify-center gap-2 mb-10">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-[#1B3A6B] text-white'
                      : 'bg-white border border-gray-200 text-gray-700 hover:border-gray-300'
                  }`}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                      selectedCategory === cat.id
                        ? 'bg-[#1B3A6B] text-white'
                        : 'bg-white border border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="space-y-8">
                {visibleCategories.map((cat) => (
                  <div key={cat.id}>
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3">{cat.label}</h3>
                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                      <Accordion type="single" collapsible className="w-full">
                        {cat.items.map((item, idx) => (
                          <AccordionItem
                            key={item.id ?? `${cat.id}-${idx}`}
                            value={`${cat.id}-${idx}`}
                            className="border-b border-gray-200 last:border-b-0 px-5"
                          >
                            <AccordionTrigger className="py-4 text-left text-sm sm:text-base font-medium text-gray-900 hover:no-underline">
                              {item.question}
                            </AccordionTrigger>
                            <AccordionContent className="pb-4 text-sm text-gray-600 leading-relaxed">
                              <div dangerouslySetInnerHTML={{ __html: item.answer || '' }} />
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm py-12 px-6 text-center text-sm text-gray-500">
              {error?.response?.status === 401
                ? 'FAQs could not be loaded (401 Unauthorized — check VITE_WEBSITE_API_TOKEN in .env).'
                : 'No FAQs available right now.'}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
