import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { websiteApi, endpoints } from '../api/client';

const SITE_URL = 'https://hindustanassistance.in';
const DEFAULT_IMAGE = `${SITE_URL}/nav-logo.png`;
const ENV_GSC_CODE = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION || '';

let cachedVerificationPromise = null;
function fetchGoogleVerificationCode() {
  if (ENV_GSC_CODE) return Promise.resolve(ENV_GSC_CODE);
  if (!cachedVerificationPromise) {
    cachedVerificationPromise = websiteApi
      .get(endpoints.seoConfig())
      .then((res) => String(res.data?.data?.google_site_verification || '').trim())
      .catch(() => '');
  }
  return cachedVerificationPromise;
}

export default function Head({ title, description, keywords, image, noIndex = false }) {
  const { pathname } = useLocation();
  const [gscCode, setGscCode] = React.useState(ENV_GSC_CODE);

  React.useEffect(() => {
    let active = true;
    if (!ENV_GSC_CODE) {
      fetchGoogleVerificationCode().then((code) => {
        if (active && code) setGscCode(code);
      });
    }
    return () => {
      active = false;
    };
  }, []);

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
  const robotsContent = noIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDesc} />
      <meta name="keywords" content={pageKeywords} />
      <meta name="robots" content={robotsContent} />
      <meta name="googlebot" content={noIndex ? 'noindex, nofollow' : 'index, follow'} />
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
