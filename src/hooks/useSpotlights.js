import { useEffect, useState } from 'react';
import { websiteApi, endpoints, CRM_API_BASE } from '../api/client';

function resolveMediaUrl(url) {
  if (!url) return '';
  if (/^https?:\/\//i.test(url) || url.startsWith('data:')) return url;
  return `${CRM_API_BASE}/${String(url).replace(/^\/+/, '')}`;
}

function toYoutubeEmbedUrl(url) {
  if (!url) return '';
  const trimmed = String(url).trim();
  if (trimmed.includes('youtube.com/embed/')) return trimmed;
  const watchMatch = trimmed.match(/[?&]v=([^&]+)/);
  if (watchMatch?.[1]) return `https://www.youtube.com/embed/${watchMatch[1]}`;
  const shortMatch = trimmed.match(/youtu\.be\/([^?&/]+)/);
  if (shortMatch?.[1]) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  return trimmed;
}

function mapSpotlight(item, index) {
  const rawUploadedVideo = item?.videoFileUrl || item?.video_file_url || '';
  const rawVideo = rawUploadedVideo || item?.videoUrl || item?.video_url || item?.video || item?.mp4_url || '';
  const rawYoutube = rawUploadedVideo ? '' : (item?.youtubeUrl || item?.youtube_url || item?.embed_url || '');
  const isYoutube = !rawUploadedVideo && (/youtu\.?be/i.test(rawVideo) || Boolean(rawYoutube));

  return {
    id: item?.id ?? item?.slug ?? `spotlight-${index}`,
    category: item?.category || item?.tag || item?.label || 'SPOTLIGHT',
    title: item?.title || item?.heading || '',
    description: item?.description || item?.short_description || item?.summary || '',
    thumbnail: resolveMediaUrl(
      item?.thumbnail_url || item?.thumbnail || item?.image_url || item?.image || item?.poster_url
    ),
    videoUrl: isYoutube ? '' : resolveMediaUrl(rawVideo),
    youtubeUrl: isYoutube ? toYoutubeEmbedUrl(rawYoutube || rawVideo) : '',
    duration: item?.duration || '',
    featured: Boolean(item?.is_featured ?? item?.featured),
  };
}

/**
 * Fetches spotlight videos from the CRM website API.
 */
export default function useSpotlights() {
  const [spotlights, setSpotlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);

    websiteApi
      .get(endpoints.spotlights())
      .then((res) => {
        if (!active) return;
        const payload = res.data;
        const rawList = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.data)
            ? payload.data
            : Array.isArray(payload?.spotlights)
              ? payload.spotlights
              : Array.isArray(payload?.results)
                ? payload.results
                : [];

        const mapped = rawList.map(mapSpotlight).filter((item) => item.title);
        // Place featured item first if marked by API
        mapped.sort((a, b) => Number(b.featured) - Number(a.featured));
        setSpotlights(mapped);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setSpotlights([]);
        setError(true);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const featured = spotlights[0] || null;
  const sideItems = spotlights.slice(1, 5);

  return { spotlights, featured, sideItems, loading, error };
}
