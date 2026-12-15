import React from 'react';
import { endpoints } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function MyPlans() {
  const {
      fetchWithAuth: e
    } = useAuth(),
    [t, s] = React.useState(null),
    [i, o] = React.useState(!0),
    [l, u] = React.useState(null);
  if (React.useEffect(() => {
    let y = !0;
    async function j() {
      o(!0), u(null);
      try {
        const b = await e(endpoints.myOrderList());
        let S;
        b && typeof b.json == "function" ? S = await b.json() : b && b.data !== void 0 ? S = b.data : S = b;
        const E = Array.isArray(S) ? S : Array.isArray(S == null ? void 0 : S.results) ? S.results : [];
        y && s(E);
      } catch (b) {
        console.error("Failed to load orders", b), y && (s([]), u("Failed to load orders. Try again later."));
      } finally {
        y && o(!1);
      }
    }
    return j(), () => {
      y = !1;
    };
  }, [e]), i) return <div className="p-6">Loading your plans…</div>;
  if (l) return <div className="p-6 text-red-600">{l}</div>;
  if (!t || t.length === 0) return <div className="p-6 text-gray-600">You have no active plans yet.</div>;
  const p = y => y ? new Date(y).toLocaleString() : "—",
    f = y => y ? new Date(y).toLocaleDateString() : "—",
    m = y => {
      const b = {
        pending: {
          label: "Pending",
          classes: "bg-yellow-50 text-yellow-700"
        },
        paid: {
          label: "Paid",
          classes: "bg-green-50 text-green-700"
        },
        cancelled: {
          label: "Cancelled",
          classes: "bg-red-50 text-red-700"
        },
        failed: {
          label: "Failed",
          classes: "bg-red-50 text-red-700"
        },
        active: {
          label: "Active",
          classes: "bg-green-50 text-green-700"
        }
      }[y] || {
        label: y || "Unknown",
        classes: "bg-gray-50 text-gray-700"
      };
      return <div className={`px-3 py-1 rounded-full text-sm ${b.classes}`}>{b.label}</div>;
    };
  return <div className="space-y-4">{t.map(y => {
      var j;
      return <div key={y.id} className="border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4"><div><div className="text-lg font-semibold">{((j = y.plan) == null ? void 0 : j.title) ?? y.plan_title ?? "Untitled plan"} <span className="text-sm text-gray-500">— {y.duration_years} year{y.duration_years > 1 ? "s" : ""}</span></div><div className="text-sm text-gray-600 mt-1">Purchased: {p(y.created_at)}</div>{y.expires_at && <div className="text-sm text-gray-600">Expires: {f(y.expires_at)}</div>}<div className="mt-2 flex flex-wrap items-center gap-3">{y.invoice_pdf_url && <a href={y.invoice_pdf_url} target="_blank" rel="noreferrer" className="text-sm underline">Download invoice</a>}{y.policy_pdf_url && <a href={y.policy_pdf_url} target="_blank" rel="noreferrer" className="text-sm underline">Download policy</a>}</div></div><div className="flex flex-wrap items-center justify-between md:justify-end gap-4"><div className="text-left md:text-right"><div className="text-sm text-gray-500">Price</div><div className="font-semibold">{y.price ?? "—"} {y.currency ?? ""}</div></div>{m(y.status)}</div></div>;
    })}</div>;
}
