import React from 'react';
import { websiteApi, endpoints } from '../api/client';

/**
 * Fetches testimonials from the CRM website API and falls back to the provided defaults.
 */
export function useTestimonials(fallback = []) {
  const [testimonials, setTestimonials] = React.useState(fallback);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    websiteApi
      .get(endpoints.testimonials())
      .then((res) => {
        if (!active) return;
        const payload = res.data;
        const rows = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload?.results)
            ? payload.results
            : Array.isArray(payload)
              ? payload
              : [];

        if (rows.length > 0) {
          setTestimonials(
            rows.map((item) => ({
              id: item.id ?? item.pk,
              name: item.name || 'Verified HRA Customer',
              designation: item.designation || item.location || '',
              image_url: item.image_url || item.image || '',
              text: item.message || item.text || item.quote || '',
              rating: Math.max(1, Math.min(5, Number(item.rating) || 5)),
            }))
          );
        }
      })
      .catch((err) => {
        console.error('Error fetching testimonials:', err);
        if (active) setError(err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { testimonials, loading, error };
}
