import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, Button, Skeleton } from './ui';
import { websiteApi, endpoints } from '../api/client';

function normalizeBlogs(payload) {
  const rows = Array.isArray(payload?.data)
    ? payload.data
    : Array.isArray(payload?.results)
      ? payload.results
      : Array.isArray(payload)
        ? payload
        : [];

  return rows.slice(0, 2).map((item) => ({
    id: item.id ?? item.pk ?? item.slug,
    image: item.image_url || item.banner_image_url || item.feature_image_url || '/assets/images/about.webp',
    title: item.title || '',
    description: item.short_description || item.description || '',
    url: item.website_path || item.seo_url || `/blog/${item.slug}`,
  }));
}

export default function BlogSection() {
  const [posts, setPosts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    (async () => {
      try {
        let list = [];
        try {
          const featuredRes = await websiteApi.get(endpoints.blogsFeatured());
          list = normalizeBlogs(featuredRes.data);
        } catch (featuredErr) {
          // If featured endpoint returns 401, propagate; otherwise fall back to latest blogs
          if (featuredErr?.response?.status === 401) throw featuredErr;
        }

        if (list.length === 0) {
          const latestRes = await websiteApi.get(endpoints.blogs(), { params: { page: 1 } });
          list = normalizeBlogs(latestRes.data);
        }

        if (active) setPosts(list);
      } catch (err) {
        console.error('Error fetching latest blogs:', err);
        if (active) {
          setError(err);
          setPosts([]);
        }
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-12 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4">Latest From Our Blog</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Stay informed with the latest towing industry news, safety tips, and expert advice from our professional team.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {loading ? (
            [0, 1].map((idx) => (
              <Card key={idx} className="overflow-hidden">
                <Skeleton className="w-full h-64" />
                <CardContent className="p-6 space-y-4">
                  <Skeleton className="h-7 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-10 w-32" />
                </CardContent>
              </Card>
            ))
          ) : posts.length > 0 ? (
            posts.map((post, idx) => (
              <Card key={post.id || idx} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">{post.description}</p>
                  <Link to={post.url}>
                    <Button className="bg-primary text-white font-semibold">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="md:col-span-2 text-center py-8 text-gray-500">
              {error?.response?.status === 401
                ? 'Latest blogs could not be loaded (401 Unauthorized — check VITE_WEBSITE_API_TOKEN in .env).'
                : 'No blog posts available.'}
            </div>
          )}
        </div>

        <div className="text-center mt-12">
          <Link to="/blog">
            <Button
              size="lg"
              variant="outline"
              className="border-destructive text-destructive hover:bg-destructive hover:text-white"
            >
              View All Blog Posts
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
