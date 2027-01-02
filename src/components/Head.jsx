import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { websiteApi, endpoints } from '../api/client';

const SITE_URL = 'https://hindustanassistance.in';
const DEFAULT_IMAGE = `${SITE_URL}/nav-logo.png`;
const ENV_GSC_CODE = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION || 'LT8lN66EmhtdHK8p1436QUX11WgOzJStLZquvesX5ds';

let cachedSeoPromise = null;
function fetchSeoConfig() {
  if (!cachedSeoPromise) {
    cachedSeoPromise = websiteApi
      .get(endpoints.seoConfig())
      .then((res) => res.data?.data || null)
      .catch(() => null);
  }
  return cachedSeoPromise;
}

export default function Head({ title, description, keywords, image, noIndex = false }) {
  const { pathname } = useLocation();
  const [seoConfig, setSeoConfig] = React.useState(null);

  React.useEffect(() => {
    let active = true;
    fetchSeoConfig().then((cfg) => {
      if (active && cfg) setSeoConfig(cfg);
    });
    return () => {
      active = false;
    };
  }, []);

  const gscCode = String(seoConfig?.google_site_verification || ENV_GSC_CODE || '').trim();
  const effectiveNoIndex = noIndex || (seoConfig && seoConfig.is_indexing_allowed === false);

  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const pageTitle = title || 'Hindustan Assistance | 24/7 Roadside Support';
  const defaultDesc =
    'Hindustan Assistance provides 24/7 roadside assistance, towing service, battery jumpstart, fuel delivery and breakdown support across India.';
  const pageDesc = description || defaultDesc;
  const defaultKeywords =
    'roadside assistance Gujarat, towing service Surat, car breakdown help, vehicle recovery service, battery jumpstart, fuel delivery';
  const pageKeywords = keywords && keywords.trim() !== '' ? keywords : defaultKeywords;
  const pageImage = image || DEFAULT_IMAGE;
  const robotsContent = effectiveNoIndex
    ? 'noindex, nofollow'
    : seoConfig?.robots_meta || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const googlebotContent = effectiveNoIndex ? 'noindex, nofollow' : seoConfig?.googlebot_meta || 'index, follow';

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDesc} />
      <meta name="keywords" content={pageKeywords} />
      <meta name="robots" content={robotsContent} />
      <meta name="googlebot" content={googlebotContent} />
      {gscCode && <meta name="google-site-verification" content={gscCode} />}
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:site_name" content="Hindustan Assistance" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDesc} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={pageImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDesc} />
      <meta name="twitter:image" content={pageImage} />
    </Helmet>
  );
}
