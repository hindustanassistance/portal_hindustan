import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CheckCircle2 as CircleCheckBig, Mail, FileText, Car, Download, Home as House, Calendar, Phone, ArrowLeft, CreditCard, Truck, Info } from 'lucide-react';
import { api, websiteApi, endpoints } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { usePlansApi } from '../hooks/usePlansApi';

function loadRazorpayScript() {
  return new Promise((e, t) => {
    if (window.Razorpay) return e(!0);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js", s.onload = () => e(!0), s.onerror = () => t(new Error("Razorpay SDK failed to load")), document.body.appendChild(s);
  });
}

function validate(e) {
  var s, i, o, l, u, p, f, m;
  const t = {};
  return (s = e.name) != null && s.trim() || (t.name = "Name of the insured is required"), (i = e.period) != null && i.trim() || (t.period = "Period is required"), (o = e.vehicle_make) != null && o.trim() || (t.vehicle_make = "Vehicle make is required"), (l = e.vehicle_model) != null && l.trim() || (t.vehicle_model = "Vehicle model is required"), (u = e.rto_location) != null && u.trim() || (t.rto_location = "RTO City is required"), (p = e.vehicle_number) != null && p.trim() || (t.vehicle_number = "Registration number is required"), e.registration_date || (t.registration_date = "Registration date is required"), (f = e.engine_no) != null && f.trim() || (t.engine_no = "Engine number is required"), (m = e.chassis_no) != null && m.trim() || (t.chassis_no = "Chassis number is required"), e.seating_capacity && isNaN(Number(e.seating_capacity)) && (t.seating_capacity = "Seating capacity must be a number"), t;
}

export default function CheckoutPage() {
  var ie, I, q, O, B, $, H, W, Z, ne, xe;
  const [e] = useSearchParams(),
    t = useNavigate(),
    s = e.get("planId"),
    i = e.get("brandId"),
    brandNameParam = e.get("brandName") || "",
    modelNameParam = e.get("model") || e.get("modelName") || "",
    o = Number(e.get("priceIdx") ?? 0),
    {
      brandPlanDetail: l
    } = usePlansApi(),
    [u, p] = React.useState(null),
    [f, m] = React.useState([]),
    [y, j] = React.useState(o || 0),
    [b, S] = React.useState(!1),
    [E, R] = React.useState(null),
    [_, A] = React.useState({
      name: "",
      email: "",
      phone: "",
      vehicle_number: "",
      vehicle_make: brandNameParam,
      vehicle_model: modelNameParam,
      rto_location: "",
      registration_date: "",
      manufacture_on: "",
      engine_no: "",
      chassis_no: "",
      fuel_type: "",
      vehicle_type: "",
      seating_capacity: "",
      type_of_body: "",
      cc_kw: ""
    }),
    [N, k] = React.useState({}),
    [T, P] = React.useState(!1),
    [D, F] = React.useState(null),
    [V, K] = React.useState(null),
    [downloadingDoc, setDownloadingDoc] = React.useState(null),
    [downloadError, setDownloadError] = React.useState(null),
    [brandsList, setBrandsList] = React.useState([]),
    [modelsList, setModelsList] = React.useState([]),
    [selectedBrandId, setSelectedBrandId] = React.useState(i || ""),
    {
      fetchWithAuth: he,
      user: ce
    } = useAuth();

  React.useEffect(() => {
    let active = true;
    websiteApi
      .get(endpoints.brands())
      .then((res) => {
        if (!active) return;
        const rows = Array.isArray(res.data) ? res.data : (res.data?.data ?? res.data?.results ?? []);
        setBrandsList(rows);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  React.useEffect(() => {
    if (!selectedBrandId) {
      setModelsList([]);
      return;
    }
    let active = true;
    websiteApi
      .get(endpoints.models(selectedBrandId))
      .then((res) => {
        if (!active) return;
        const rows = Array.isArray(res.data) ? res.data : (res.data?.data ?? res.data?.results ?? []);
        setModelsList(rows);
      })
      .catch(() => setModelsList([]));
    return () => {
      active = false;
    };
  }, [selectedBrandId]);

  React.useEffect(() => {
    const brandName = u?.brand?.name;
    if (brandName) {
      A((prev) => (prev.vehicle_make ? prev : { ...prev, vehicle_make: brandName }));
    }
  }, [u]);

  // Auto-prefill customer details when logged in
  React.useEffect(() => {
    if (!ce) return;
    const fullName =
      ce.name || [ce.first_name, ce.last_name].filter(Boolean).join(' ').trim() || '';
    A((prev) => ({
      ...prev,
      name: prev.name || fullName,
      email: prev.email || ce.email || '',
      phone: prev.phone || ce.phone || '',
    }));
  }, [ce]);
  React.useEffect(() => {
    async function ee() {
      if (!i || !s) {
        R("Missing brand or plan ID");
        return;
      }
      S(!0), R(null);
      try {
        if (l && String(l.id ?? l.pk) === String(s)) p(l);else {
          const ge = await websiteApi.get(endpoints.brandPlanDetail(i, s));
          p(ge.data?.data ?? ge.data);
        }
      } catch (ge) {
        R((ge == null ? void 0 : ge.message) || "Failed to load plan");
      } finally {
        S(!1);
      }
    }
    ee();
  }, [i, s, l]), React.useEffect(() => {
    const ee = (u == null ? void 0 : u.effective_prices) ?? (u == null ? void 0 : u.plan_prices) ?? (u == null ? void 0 : u.pricingPlans) ?? (u == null ? void 0 : u.prices) ?? [];
    m(Array.isArray(ee) ? ee : []);
    const ge = (ee || [])[y] || {},
      je = ge.duration_display ?? ge.duration_label ?? (ge.duration_years ? `${ge.duration_years} year(s)` : ge.duration ?? "");
    je && A(Te => ({
      ...Te,
      period: je
    }));
  }, [u, y]);
  const te = (ee, ge) => {
    A(je => ({
      ...je,
      [ee]: ge
    })), k(je => ({
      ...je,
      [ee]: void 0
    }));
  };
  function ue(ee) {
    if (!ee && ee !== 0) return "—";
    const ge = Number(String(ee).replace(/[^0-9.-]/g, ""));
    return Number.isNaN(ge) ? ee : new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(ge);
  }
  const me = async ee => {
    var Te, Fe, Be;
    (Te = ee == null ? void 0 : ee.preventDefault) == null || Te.call(ee), F(null);
    const ge = validate(_);
    if (Object.keys(ge).length) {
      k(ge);
      return;
    }
    if (!u) {
      F("No plan selected");
      return;
    }
    const je = f[y] ?? f[0];
    if (!je) {
      F("No pricing option selected");
      return;
    }
    if (!ce && (!_.email || !_.email.trim())) {
      k(Me => ({
        ...Me,
        email: "Email is required for checkout"
      })), P(!1);
      return;
    }
    P(!0);
    try {
      const Me = {
          brand_id: i,
          brand_plan_id: s,
          plan_id: u.plan?.id ?? u.plan_id ?? u.id ?? u.pk ?? s,
          price_id: je.id ?? je.pk ?? null,
          duration_years: je.duration_years ?? je.duration ?? je.years ?? null,
          period: _.period || null,
          name: _.name,
          email: _.email,
          phone: _.phone,
          coverage_start: _.coverage_start,
          coverage_end: _.coverage_end,
          vehicle_number: _.vehicle_number,
          vehicle_make: _.vehicle_make,
          vehicle_model: _.vehicle_model,
          rto_location: _.rto_location,
          registration_date: _.registration_date,
          manufacture_on: _.manufacture_on,
          engine_number: _.engine_no,
          chassis_number: _.chassis_no,
          fuel_type: _.fuel_type,
          vehicle_type: _.vehicle_type,
          type_of_body: _.type_of_body,
          cc_kw: _.cc_kw,
          seating_capacity: _.seating_capacity ? Number(_.seating_capacity) : null
        },
        Pe = await websiteApi.post(endpoints.createRazorpayOrder(), Me);
      const Ee = Pe.data?.data ?? Pe.data ?? {},
        {
          razorpay_order_id: wt,
          razorpay_key_id: St,
          amount: qe,
          currency: pt,
          order_id: $e,
          policy_url: yt,
          invoice_url: tt
        } = Ee;
      const razorpayKey = St || import.meta.env.VITE_RAZORPAY_KEY_ID || "";
      if (!wt || !razorpayKey) {
        throw new Error(Ee?.msg || Ee?.error || Ee?.message || "Invalid Razorpay order response from CRM");
      }
      await loadRazorpayScript();
      const re = {
        key: razorpayKey,
        amount: qe,
        currency: pt || "INR",
        name: "Hindustan Assistance",
        description: u.plan?.title ?? u.plan?.name ?? u.title ?? u.name ?? "RSA Plan",
        order_id: wt,
        prefill: {
          name: _.name,
          email: _.email,
          contact: _.phone
        },
        notes: {
          local_order_id: ((Fe = $e == null ? void 0 : $e.toString) == null ? void 0 : Fe.call($e)) ?? "",
          plan_id: String(u.plan?.id ?? u.id ?? u.pk ?? s)
        },
        handler: async function (ve) {
          try {
            const be = await websiteApi.post(endpoints.verifyRazorpayPayment(), {
              razorpay_payment_id: ve.razorpay_payment_id,
              razorpay_order_id: ve.razorpay_order_id,
              razorpay_signature: ve.razorpay_signature,
              order_id: $e,
              ...Me
            });
            const we = be.data?.data ?? be.data ?? {};
            K({
              verify: we,
              created_user: Boolean(we.created_user),
              order_id: we.order_id ?? $e,
              policy_url: we.policy_url ?? yt,
              invoice_url: we.invoice_url ?? tt
            }), P(!1);
          } catch (be) {
            console.error("Verification error", be);
            const errMsg = be?.response?.data?.msg || be?.response?.data?.error || be?.response?.data?.message || be?.message || String(be);
            F(errMsg), P(!1);
          }
        },
        modal: {
          ondismiss: function () {
            P(!1);
          }
        }
      };
      new window.Razorpay(re).open();
    } catch (Me) {
      console.error(Me);
      const errMsg = Me?.response?.data?.msg || Me?.response?.data?.error || Me?.response?.data?.message || Me?.message || "Failed to create order";
      F(errMsg), P(!1);
    }
  };
  const downloadDocument = async (url, filename, key) => {
    if (!url) {
      alert("Document is not available yet.");
      return;
    }
    setDownloadingDoc(key);
    setDownloadError(null);
    try {
      const res = await websiteApi.get(url, { responseType: "blob" });
      const blob = res.data;
      if (blob && blob.type && blob.type.includes("text/html")) {
        throw new Error("CRM returned an HTML/admin login page instead of a PDF. Update crm_hindustan to serve this PDF via an /api/website/ endpoint without admin session auth.");
      }
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 1000);
    } catch (err) {
      console.error("Download error:", err);
      const isNetwork = err?.code === "ERR_NETWORK" || err?.message === "Network Error";
      setDownloadError(
        isNetwork
          ? `CORS/Network error downloading from ${url}. Restart Vite dev server or configure CORS / /api/website/ PDF endpoint in crm_hindustan.`
          : err?.message || "Failed to download document."
      );
    } finally {
      setDownloadingDoc(null);
    }
  };
  return V ? (<div className="min-h-screen bg-gray-50"><div className="max-w-4xl mx-auto py-8 sm:py-12 px-4"><div className="bg-white rounded-2xl shadow-2xl border-t-4 border-green-500 overflow-hidden"><div className="bg-gradient-to-r from-green-50 to-emerald-50 p-5 sm:p-8 border-b border-green-100"><div className="text-center"><div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-green-100 rounded-full mb-4 shadow-lg"><CircleCheckBig className="w-12 h-12 sm:w-14 sm:h-14 text-green-600" /></div><h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-2">Payment Successful!</h2><p className="text-base sm:text-lg text-gray-700 mb-4">Your roadside assistance plan is now active</p></div></div><div className="p-4 sm:p-8">{V.created_user && <div className="mb-8 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-5 flex items-start gap-4"><div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0"><Mail className="w-5 h-5 text-blue-600" /></div><div><h3 className="font-bold text-blue-900 mb-1">Account Created Successfully</h3><p className="text-sm text-blue-800">We've created an account for you using your email address. Please check your email to set your password and access your account dashboard.</p></div></div>}<div className="grid md:grid-cols-3 gap-4 mb-8"><div className="bg-green-50 rounded-lg p-4 border border-green-100"><div className="flex items-center gap-3"><CircleCheckBig className="w-6 h-6 text-green-600 flex-shrink-0" /><div><div className="font-semibold text-gray-900 text-sm">Payment Verified</div><div className="text-xs text-gray-600">Transaction completed</div></div></div></div><div className="bg-blue-50 rounded-lg p-4 border border-blue-100"><div className="flex items-center gap-3"><FileText className="w-6 h-6 text-blue-600 flex-shrink-0" /><div><div className="font-semibold text-gray-900 text-sm">Documents Ready</div><div className="text-xs text-gray-600">Policy & Invoice generated</div></div></div></div><div className="bg-orange-50 rounded-lg p-4 border border-orange-100"><div className="flex items-center gap-3"><Car className="w-6 h-6 text-orange-600 flex-shrink-0" /><div><div className="font-semibold text-gray-900 text-sm">Coverage Active</div><div className="text-xs text-gray-600">24/7 assistance available</div></div></div></div></div><div className="space-y-3 mb-8">{downloadError && <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">{downloadError}</div>}<button onClick={() => downloadDocument(V?.policy_url, `policy-${V?.order_id || "document"}.pdf`, "policy")} disabled={!(V != null && V.policy_url) || downloadingDoc === "policy"} className={`w-full py-4 px-6 rounded-lg font-bold shadow-lg flex items-center justify-center gap-3 transition-all transform
    ${V != null && V.policy_url ? "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]" : "bg-gray-300 text-gray-500 cursor-not-allowed"}
  `}><Download className="w-5 h-5" />{downloadingDoc === "policy" ? "Downloading Policy..." : "Download Policy Document"}</button><button onClick={() => downloadDocument(V?.invoice_url, `invoice-${V?.order_id || "document"}.pdf`, "invoice")} disabled={!(V != null && V.invoice_url) || downloadingDoc === "invoice"} className={`w-full py-4 px-6 rounded-lg font-bold shadow-lg flex items-center justify-center gap-3 transition-all transform
    ${V != null && V.invoice_url ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]" : "bg-gray-300 text-gray-500 cursor-not-allowed"}
  `}><FileText className="w-5 h-5" />{downloadingDoc === "invoice" ? "Downloading Invoice..." : "Download Invoice"}</button><button onClick={() => t("/")} className="w-full bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-800 hover:to-gray-900 text-white py-4 px-6 rounded-lg font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3"><House className="w-5 h-5" />Back to Home</button></div><div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-6 border border-orange-200 mb-8"><h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Calendar className="w-5 h-5 text-orange-600" />What's Next?</h3><ul className="space-y-3"><li className="flex items-start gap-3"><div className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">1</div><div><div className="font-semibold text-gray-900 text-sm">Check Your Email</div><div className="text-xs text-gray-600">Policy details and account information sent to your inbox</div></div></li><li className="flex items-start gap-3"><div className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">2</div><div><div className="font-semibold text-gray-900 text-sm">Save Important Documents</div><div className="text-xs text-gray-600">Download and keep your policy and invoice safe</div></div></li><li className="flex items-start gap-3"><div className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">3</div><div><div className="font-semibold text-gray-900 text-sm">Save Our Contact Number</div><div className="text-xs text-gray-600">Call 1800 2121 833 anytime for roadside assistance</div></div></li></ul></div></div></div><div className="mt-6 bg-white rounded-lg shadow-md p-4 sm:p-6 border-l-4 border-red-600"><div className="flex flex-col sm:flex-row items-start sm:items-center gap-4"><div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0"><Phone className="w-6 h-6 text-red-600" /></div><div className="flex-1"><h3 className="font-bold text-gray-900 mb-1">Need Immediate Assistance?</h3><p className="text-sm text-gray-600">Our support team is available 24/7 to help you</p></div><div className="text-left sm:text-right"><div className="text-sm text-gray-600">Call us at</div><div className="text-xl font-bold text-red-600">1800 2121 833</div></div></div></div></div></div>) : <div className="min-h-screen bg-gray-50 py-8 sm:py-12 px-4"><style>{`
        .hra-checkout-form input,
        .hra-checkout-form select {
          width: 100%;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          background-color: #ffffff;
          padding: 9px 12px;
          font-size: 14px;
          color: #111827;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .hra-checkout-form input:focus,
        .hra-checkout-form select:focus {
          border-color: hsl(var(--primary));
          box-shadow: 0 0 0 3px rgba(4, 75, 144, 0.14);
        }
      `}</style><div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8"><div className="md:col-span-2"><div className="bg-white rounded-2xl shadow p-4 sm:p-8 border-t-4 border-indigo-600"><div className="flex items-center gap-4 mb-6"><button type="button" onClick={() => t(-1)} className="p-2 rounded border text-gray-600 hover:bg-gray-100"><ArrowLeft className="w-4 h-4" /></button><div><h1 className="text-2xl font-bold">Checkout</h1><p className="text-sm text-gray-500">Customer & Vehicle details</p></div></div>{b ? <div className="p-6 bg-white rounded shadow">Loading plan...</div> : E ? <div className="p-6 bg-red-50 rounded shadow text-red-700">{String(E)}</div> : <form onSubmit={me} className="space-y-6 hra-checkout-form"><div className="p-4 bg-indigo-50 rounded-lg border"><div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3"><div><h2 className="font-semibold text-lg">{((ie = u == null ? void 0 : u.plan) == null ? void 0 : ie.title) ?? ((I = u == null ? void 0 : u.plan) == null ? void 0 : I.name) ?? "Selected plan"}</h2><p className="text-sm text-gray-600 mt-1">{(q = u == null ? void 0 : u.brand) == null ? void 0 : q.name}</p></div><div className="text-left sm:text-right"><div className="text-sm text-gray-500">Selected</div><div className="font-semibold text-lg">{ue(((O = f[y]) == null ? void 0 : O.price) ?? ((B = f[y]) == null ? void 0 : B.amount) ?? null)}</div></div></div></div><div><label className="block text-sm font-medium text-gray-700">Period of Insurance</label><div className="mt-1"><select value={y} onChange={ee => {
                  const ge = Number(ee.target.value);
                  j(ge);
                  const je = f[ge] || {},
                    Te = je.duration_display ?? je.duration_label ?? (je.duration_years ? `${je.duration_years} year(s)` : je.duration ?? "");
                  te("period", Te);
                }} className="w-full rounded-md border-gray-300 shadow-sm py-2 px-3">{f.length ? f.map((ee, ge) => {
                    const je = ee.duration_display ?? ee.duration_label ?? (ee.duration_years ? `${ee.duration_years} year(s)` : ee.duration ?? `Option ${ge + 1}`),
                      Te = ee.price ?? ee.amount ?? "—";
                    return <option key={ge} value={ge}>{je} — ₹ {Te}</option>;
                  }) : <option>No pricing available</option>}</select></div>{N.period && <div className="text-sm text-red-600 mt-1">{N.period}</div>}</div><div><label className="block text-sm font-medium text-gray-700">Name of the Insured</label><input value={_.name} onChange={ee => te("name", ee.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm py-2 px-3" />{N.name && <div className="text-sm text-red-600 mt-1">{N.name}</div>}</div><div className="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-gray-700">Vehicle Make</label><select value={_.vehicle_make} onChange={ee => {
                  const chosenName = ee.target.value;
                  const foundBrand = brandsList.find((br) => (br.name || br.title || br.brand_name) === chosenName);
                  te("vehicle_make", chosenName);
                  te("vehicle_model", "");
                  if (foundBrand) {
                    setSelectedBrandId(String(foundBrand.id ?? foundBrand.pk));
                  }
                }} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3 bg-white"><option value="">Select Vehicle Make</option>{brandsList.map((br) => {
                    const bName = br.name || br.title || br.brand_name;
                    return bName ? <option key={br.id ?? bName} value={bName}>{bName}</option> : null;
                  })}{_.vehicle_make && !brandsList.some((br) => (br.name || br.title || br.brand_name) === _.vehicle_make) && <option value={_.vehicle_make}>{_.vehicle_make}</option>}</select>{N.vehicle_make && <div className="text-sm text-red-600 mt-1">{N.vehicle_make}</div>}</div><div><label className="block text-sm font-medium text-gray-700">Vehicle Model</label><select value={_.vehicle_model} onChange={ee => te("vehicle_model", ee.target.value)} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3 bg-white"><option value="">Select Vehicle Model</option>{modelsList.map((md) => {
                    const mName = md.name || md.title || md.model_name;
                    return mName ? <option key={md.id ?? mName} value={mName}>{mName}</option> : null;
                  })}{_.vehicle_model && !modelsList.some((md) => (md.name || md.title || md.model_name) === _.vehicle_model) && <option value={_.vehicle_model}>{_.vehicle_model}</option>}</select>{N.vehicle_model && <div className="text-sm text-red-600 mt-1">{N.vehicle_model}</div>}</div></div><div className="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-gray-700">Type of Body</label><input value={_.type_of_body} onChange={ee => te("type_of_body", ee.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm py-2 px-3" /></div><div><label className="block text-sm font-medium text-gray-700">CC / KW</label><input value={_.cc_kw} onChange={ee => te("cc_kw", ee.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm py-2 px-3" /></div></div><div className="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-gray-700">Vehicle Registration No.</label><input value={_.vehicle_number} onChange={ee => te("vehicle_number", ee.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm py-2 px-3" />{N.vehicle_number && <div className="text-sm text-red-600 mt-1">{N.vehicle_number}</div>}</div><div><label className="block text-sm font-medium text-gray-700">Registration Date</label><input type="date" value={_.registration_date} onChange={ee => te("registration_date", ee.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm py-2 px-3" />{N.registration_date && <div className="text-sm text-red-600 mt-1">{N.registration_date}</div>}</div></div><div className="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-gray-700">Engine No.</label><input value={_.engine_no} onChange={ee => te("engine_no", ee.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm py-2 px-3" />{N.engine_no && <div className="text-sm text-red-600 mt-1">{N.engine_no}</div>}</div><div><label className="block text-sm font-medium text-gray-700">Chassis No.</label><input value={_.chassis_no} onChange={ee => te("chassis_no", ee.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm py-2 px-3" />{N.chassis_no && <div className="text-sm text-red-600 mt-1">{N.chassis_no}</div>}</div></div><div className="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-gray-700">Manufacture (month/year)</label><input placeholder="e.g. Aug 2018" value={_.manufacture_on} onChange={ee => te("manufacture_on", ee.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm py-2 px-3" /></div><div><label className="block text-sm font-medium text-gray-700">Fuel Type</label><input value={_.fuel_type} onChange={ee => te("fuel_type", ee.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm py-2 px-3" /></div></div><div className="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-gray-700">Seating Capacity</label><input value={_.seating_capacity} onChange={ee => te("seating_capacity", ee.target.value)} type="number" min="1" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm py-2 px-3" />{N.seating_capacity && <div className="text-sm text-red-600 mt-1">{N.seating_capacity}</div>}</div><div><label className="block text-sm font-medium text-gray-700">RTO Location</label><input value={_.rto_location} onChange={ee => te("rto_location", ee.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm py-2 px-3" />{N.rto_location && <div className="text-sm text-red-600 mt-1">{N.rto_location}</div>}</div></div><div className="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-gray-700">Email {!ce && <span className="text-red-500">*</span>}</label><input type="email" value={_.email} onChange={ee => te("email", ee.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm py-2 px-3" />{N.email && <div className="text-sm text-red-600 mt-1">{N.email}</div>}</div><div><label className="block text-sm font-medium text-gray-700">Phone (optional)</label><input value={_.phone} onChange={ee => te("phone", ee.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm py-2 px-3" /></div></div>{D && <div className="text-red-600">{String(D)}</div>}<div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4"><div className="text-sm text-gray-500">Secure payment via Razorpay</div><div className="flex items-center gap-3"><button type="button" onClick={() => t(-1)} className="px-4 py-2 rounded border">Back</button><button type="submit" disabled={T} className="bg-gradient-to-r from-indigo-600 to-indigo-500 text-white px-6 py-2 rounded shadow font-semibold disabled:opacity-60">{T ? "Processing..." : "Proceed to Pay"}</button></div></div></form>}</div></div><aside className="sticky top-24"><div className="bg-white rounded-2xl shadow p-6"><div className="flex items-center gap-3 mb-4"><CreditCard className="w-5 h-5 text-indigo-600" /><h3 className="text-lg font-semibold">Order Summary</h3></div><div className="space-y-3"><div className="flex justify-between text-sm text-gray-600"><div>{(($ = u == null ? void 0 : u.plan) == null ? void 0 : $.title) ?? "Plan"} <br />{(H = u == null ? void 0 : u.brand) == null ? void 0 : H.name}</div><div className="font-semibold">{ue(((W = f[y]) == null ? void 0 : W.price) ?? ((Z = f[y]) == null ? void 0 : Z.amount) ?? null)}</div></div><div className="flex justify-between text-sm text-gray-600"><div>Period</div><div className="font-semibold">{_.period || "—"}</div></div><div className="pt-3 border-t" /><div className="flex justify-between text-base font-semibold"><div>Total</div><div>{ue(((ne = f[y]) == null ? void 0 : ne.price) ?? ((xe = f[y]) == null ? void 0 : xe.amount) ?? null)}</div></div><div className="mt-4 text-xs text-gray-500 flex items-center gap-2"><Truck className="w-4 h-4" /><span>Instant policy issuance on payment (subject to verification)</span></div><div className="mt-4 text-xs text-gray-500 flex items-center gap-2"><Info className="w-4 h-4" /><span>Coverage uses local timezone for start/end datetimes.</span></div></div></div><div className="mt-4 text-center text-xs text-gray-500">Need help? Contact support@hindustan-assist.example</div></aside></div></div>;
}
