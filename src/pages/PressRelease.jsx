import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, ArrowRight } from 'lucide-react';
import { Card, CardContent, Button, Skeleton } from '../components/ui';
import { websiteApi, endpoints } from '../api/client';
import { formatDate } from '../utils/helpers';
import Head from '../components/Head';

function stripHtml(html) {
  if (!html) return '';
  return String(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

export default function PressRelease() {
  const [items, setItems] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [query, setQuery] = React.useState('');
  const [submittedQuery, setSubmittedQuery] = React.useState('');
  const [page, setPage] = React.useState(1);
  const [pagination, setPagination] = React.useState({ prev: false, next: false });

  const fetchPressReleases = React.useCallback(async (searchTerm = '', pageNum = 1) => {
    setLoading(true);
    setError(null);
    try {
      const params = { limit: 12, page: pageNum };
      if (searchTerm.trim()) params.search = searchTerm.trim();

      const res = await websiteApi.get(endpoints.pressReleases(), { params });
      const payload = res.data || {};
      const rows = Array.isArray(payload.data)
        ? payload.data
        : Array.isArray(payload.results)
          ? payload.results
          : Array.isArray(payload)
            ? payload
            : [];

      const meta = payload.meta || {};
      const currentPage = Number(meta.current_page ?? pageNum);
      const lastPage = Number(meta.last_page ?? 1);

      setItems(rows);
      setPagination({
        prev: currentPage > 1 || Boolean(payload.previous),
        next: currentPage < lastPage || Boolean(payload.next),
      });
    } catch (err) {
      console.error('Error fetching press releases:', err);
      setError(err);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    fetchPressReleases(submittedQuery, page);
  }, [fetchPressReleases, submittedQuery, page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setSubmittedQuery(query);
  };

  return (
    <>
      <Head
        title="Press Release - Hindustan Assistance"
        description="Official press releases, media announcements, and company milestones."
      />
      <div className="min-h-screen bg-gray-50">
        <section className="relative overflow-hidden bg-primary text-white">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-blue-100 mb-3">
              Hindustan Assistance
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">Press Release</h1>
            <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto">
              Official press releases, media announcements, and company milestones.
            </p>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="flex items-center flex-1 bg-white border border-gray-200 rounded-xl px-4 focus-within:ring-2 focus-within:ring-primary/30 focus-within:border-primary">
              <Search className="w-4 h-4 text-gray-400 shrink-0 mr-3 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search press releases..."
                className="w-full py-3 bg-transparent text-sm text-gray-800 focus:outline-none"
              />
            </div>
            <Button type="submit" className="bg-primary text-white px-7 py-3 h-auto rounded-xl font-semibold">
              Search
            </Button>
          </form>

          {loading ? (
            <div className="grid sm:grid-cols-2 gap-6">
              {[0, 1].map((idx) => (
                <Card key={idx} className="overflow-hidden bg-white">
                  <Skeleton className="w-full h-48" />
                  <CardContent className="p-6 space-y-3">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : items.length > 0 ? (
            <>
              <div className="grid sm:grid-cols-2 gap-6">
                {items.map((item, idx) => {
                  const targetUrl =
                    item.website_path ||
                    item.seo_url ||
                    (item.slug ? `/press-release/${item.slug}` : `/press-release/${item.id}`);
                  const image = item.image_url || item.feature_image_url || item.banner_image_url;
                  const summary = stripHtml(item.short_description || item.description || item.content || '');
                  return (
                    <Card key={item.id ?? idx} className="overflow-hidden bg-white hover:shadow-lg transition-shadow">
                      {image && (
                        <img
                          src={image}
                          alt={item.title}
                          className="w-full h-48 object-cover"
                        />
                      )}
                      <CardContent className="p-6">
                        <div className="flex items-center text-xs text-gray-500 mb-2">
                          <Calendar className="w-3.5 h-3.5 mr-1.5" />
                          <span>
                            {item.published_date_formatted || formatDate(item.published_at || item.created_at)}
                          </span>
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{item.title}</h2>
                        {summary && <p className="text-sm text-gray-600 mb-4 line-clamp-3">{summary}</p>}
                        <Link
                          to={targetUrl}
                          className="inline-flex items-center text-sm font-semibold text-primary hover:underline"
                        >
                          Read More <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {(pagination.prev || pagination.next) && (
                <div className="flex items-center justify-center gap-4 mt-10">
                  {pagination.prev && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                    >
                      ← Previous
                    </Button>
                  )}
                  <span className="text-sm font-semibold text-gray-700">Page {page}</span>
                  {pagination.next && (
                    <Button
                      type="button"
                      className="bg-primary text-white"
                      onClick={() => setPage((p) => p + 1)}
                    >
                      Next →
                    </Button>
                  )}
                </div>
              )}
            </>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm py-16 px-6 text-center">
              <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <Search className="w-6 h-6 text-gray-400" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                {error?.response?.status === 401 ? 'Unable to load press releases' : 'No press releases yet'}
              </h2>
              <p className="text-sm text-gray-500 max-w-sm mx-auto">
                {error?.response?.status === 401
                  ? '401 Unauthorized — please check VITE_WEBSITE_API_TOKEN in .env.'
                  : 'Check back soon for official press releases and announcements.'}
              </p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
