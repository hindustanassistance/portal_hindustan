import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';
import { websiteApi, endpoints } from '../api/client';
import { formatDate } from '../utils/helpers';
import Head from '../components/Head';

export default function PressReleaseDetails() {
  const { slug } = useParams();
  const [article, setArticle] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    let active = true;
    if (!slug) return;
    setLoading(true);
    setError(null);

    websiteApi
      .get(endpoints.pressReleaseDetail(slug))
      .then((res) => {
        if (!active) return;
        setArticle(res.data?.data ?? res.data ?? null);
        window.scrollTo(0, 0);
      })
      .catch((err) => {
        console.error('Error fetching press release detail:', err);
        if (active) {
          setError(err);
          setArticle(null);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return <div className="text-center py-20 text-gray-500">Loading press release...</div>;
  }

  if (error || !article) {
    return (
      <div className="text-center py-20 px-4">
        <p className="text-red-500 mb-4">
          {error?.response?.status === 401
            ? 'Unable to load press release (401 Unauthorized — check VITE_WEBSITE_API_TOKEN in .env).'
            : 'Press release not found.'}
        </p>
        <Link to="/press-release" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Press Release</span>
        </Link>
      </div>
    );
  }

  const heroImage = article.banner_image_url || article.feature_image_url || article.image_url;
  const bodyHtml = article.content || article.description || article.body || '';
  const published = article.published_date_formatted || formatDate(article.published_at || article.created_at);

  return (
    <>
      <Head
        title={article.meta_title || article.title || 'Press Release - Hindustan Assistance'}
        description={article.meta_description || article.short_description || ''}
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
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <Link
              to="/press-release"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-blue-100 hover:text-white mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Press Release</span>
            </Link>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight mb-3">{article.title}</h1>
            {published && (
              <div className="flex items-center text-xs sm:text-sm text-blue-100">
                <Calendar className="w-4 h-4 mr-1.5" />
                <span>{published}</span>
              </div>
            )}
          </div>
        </section>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-8">
            {heroImage && (
              <img
                src={heroImage}
                alt={article.title}
                className="w-full max-h-96 object-cover rounded-xl mb-6"
              />
            )}
            <div
              className="prose prose-sm sm:prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />
          </div>
        </article>
      </div>
    </>
  );
}
