import React from 'react';
import { Link } from 'react-router-dom';
import { api, endpoints } from '../api/client';
import { CONSENT_KEY } from '../utils/helpers';

export default function CookieConsentBanner() {
  const [e, t] = React.useState(!1);
  React.useEffect(() => {
    const i = localStorage.getItem(CONSENT_KEY);
    t(!i);
  }, []);
  const s = async i => {
    const o = new Date().toISOString();
    localStorage.setItem(CONSENT_KEY, i), localStorage.setItem("cookie_consent_at", o), localStorage.setItem("cookie_consent_version", "v1"), t(!1);
    try {
      await api.post(endpoints.cookieConsent(), {
        choice: i,
        consent_at: o,
        consent_version: "v1"
      });
    } catch {}
  };
  return e ? <div className="fixed inset-x-0 bottom-0 z-[80] border-t border-gray-200 bg-white shadow-2xl"><div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between"><p className="text-xs text-gray-700 md:text-sm">We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies. <Link to="/privacy-policy" className="font-medium text-gray-900 underline hover:text-indigo-600">Learn more</Link>.</p><div className="flex shrink-0 items-center gap-2"><button type="button" onClick={() => s("rejected")} className="rounded bg-red-600 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white hover:bg-red-700">Reject All</button><button type="button" onClick={() => s("accepted")} className="rounded bg-red-700 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white hover:bg-red-800">Accept All</button></div></div></div> : null;
}
