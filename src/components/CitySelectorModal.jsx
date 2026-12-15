import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, Button } from './ui';
import { api } from '../api/client';
import { getCityName, getCitySlug } from '../utils/helpers';

export default function CitySelectorModal({
  open: e,
  onOpenChange: t,
  onSelectCity: s,
  storageKey: i = "selectedCitySlug"
}) {
  const [o, l] = React.useState([]),
    [u, p] = React.useState(!1),
    [f, m] = React.useState(null),
    y = React.useMemo(() => [...o].sort((b, S) => String(getCityName(b)).localeCompare(String(getCityName(S)))), [o]);
  React.useEffect(() => {
    if (!e) return;
    let b = !0;
    return (async () => {
      var E;
      p(!0), m(null);
      try {
        const R = await api.get("api/cities/"),
          _ = ((E = R == null ? void 0 : R.data) == null ? void 0 : E.data) ?? (R == null ? void 0 : R.data) ?? [];
        b && l(Array.isArray(_) ? _ : []);
      } catch (R) {
        b && m(R);
      } finally {
        b && p(!1);
      }
    })(), () => {
      b = !1;
    };
  }, [e]);
  const j = b => {
    if (!b) {
      try {
        localStorage.removeItem(i), localStorage.removeItem("selectedCityName");
      } catch {}
      s == null || s(null);
      return;
    }
    const S = getCitySlug(b),
      E = getCityName(b);
    try {
      localStorage.setItem(i, S), localStorage.setItem("selectedCityName", E);
    } catch {}
    s == null || s(b);
  };
  return <Dialog open={e} onOpenChange={t}><DialogContent className="w-full max-w-xl p-6"><DialogHeader><DialogTitle>Select City</DialogTitle></DialogHeader>{u && <div className="py-6 text-sm text-gray-600">Loading cities...</div>}{f && <div className="py-6 text-sm text-red-600">Failed to load cities. Please try again.</div>}{!u && !f && <div className="max-h-[60vh] overflow-auto pr-1"><div className="space-y-2"><button type="button" onClick={() => j(null)} className="w-full text-left rounded-xl border border-gray-200 bg-white px-4 py-3 hover:bg-gray-50 transition-colors"><div className="font-semibold text-gray-900">None</div><div className="text-xs text-gray-500">Continue without selecting a city</div></button>{y.length === 0 ? <div className="py-6 text-sm text-gray-600">No cities available.</div> : y.map(b => {
            const S = getCitySlug(b),
              E = getCityName(b);
            return <button key={S} type="button" onClick={() => j(b)} className="w-full text-left rounded-xl border border-gray-200 bg-white px-4 py-3 hover:bg-gray-50 transition-colors"><div className="font-semibold text-gray-900">{E}</div><div className="text-xs text-gray-500">({S})</div></button>;
          })}</div><div className="mt-5 flex justify-end"><Button type="button" variant="outline" onClick={() => t == null ? void 0 : t(!1)}>Cancel</Button></div></div>}</DialogContent></Dialog>;
}
