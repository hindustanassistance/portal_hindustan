import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function Head({ title, description, keywords }) {
  const url = typeof window !== 'undefined' ? window.location.href : 'https://hindustanassistance.in';
  const defaultDesc =
    'Hindustan Assistance provides 24/7 roadside assistance, towing service, battery jumpstart, fuel delivery and breakdown support across India.';
  const defaultKeywords =
    'roadside assistance Gujarat, towing service Surat, car breakdown help, vehicle recovery service, battery jumpstart, fuel delivery';

  return (
    <Helmet>
      <title>{title || 'Hindustan Assistance | 24/7 Roadside Support'}</title>
      <meta name="description" content={description || defaultDesc} />
      <meta name="keywords" content={keywords && keywords.trim() !== '' ? keywords : defaultKeywords} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title || 'Hindustan Assistance'} />
      <meta property="og:description" content={description || defaultDesc} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
    </Helmet>
  );
}
