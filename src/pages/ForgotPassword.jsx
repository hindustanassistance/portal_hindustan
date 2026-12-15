import React from 'react';
import { Lock, Check, AlertCircle as CircleAlert, Mail, ArrowLeft } from 'lucide-react';
import { API_BASE } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function ForgotPassword({
  onBack: e
}) {
  const {
      fetchWithAuth: t
    } = useAuth(),
    [s, i] = React.useState(""),
    [o, l] = React.useState(!1),
    [u, p] = React.useState(null),
    [f, m] = React.useState({});
  async function y(b) {
    if (b.preventDefault(), l(!0), p(null), m({}), !s) {
      p("Please enter your email address."), l(!1);
      return;
    }
    try {
      const S = await t(`${API_BASE}/api/forgot-password/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          email: s
        })
      });
      let E = null;
      try {
        E = await S.json();
      } catch {
        if (!S.ok) throw new Error("Failed to send reset email (non-JSON).");
      }
      if (!S.ok) throw E || new Error("Failed to send reset email.");
      p((E == null ? void 0 : E.message) || "If an account exists, we'll send a reset link to this email.");
    } catch (S) {
      if (console.error("Forgot password failed", S), S && typeof S == "object" && !Array.isArray(S)) {
        m(S);
        const E = S.non_field_errors || S.detail || S.email;
        p(E || "Please fix the errors below.");
      } else p((S == null ? void 0 : S.message) || String(S) || "Failed to send reset email.");
    } finally {
      l(!1);
    }
  }
  const j = u && (u.toLowerCase().includes("send") || u.toLowerCase().includes("if an account"));
  return <div className="min-h-screen bg-gray-50"><div className="flex items-center justify-center px-4 py-12 lg:py-20"><div className="w-full max-w-md"><div className="bg-white rounded-2xl shadow-2xl p-8 border-t-4 border-red-600"><div className="flex justify-center mb-6"><div className="w-16 h-16 bg-gradient-to-br from-red-600 to-orange-500 rounded-full flex items-center justify-center"><Lock className="w-8 h-8 text-white" /></div></div><div className="text-center mb-8"><h2 className="text-3xl font-bold text-gray-900 mb-2">Forgot Password?</h2><p className="text-gray-600">Enter your email and we'll send you a reset link</p></div><form onSubmit={y} aria-busy={o ? "true" : "false"}>{u && <div className={`mb-6 rounded-lg p-4 flex items-start gap-3 border-l-4 ${j ? "bg-green-50 border-green-600" : "bg-red-50 border-red-600"}`} role="status" aria-live="polite">{j ? <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" /> : <CircleAlert className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />}<p className={`text-sm ${j ? "text-green-800" : "text-red-800"}`}>{u}</p></div>}<div className="space-y-5"><div><label htmlFor="forgot_email" className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label><div className="relative"><div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Mail className="h-5 w-5 text-gray-400" /></div><input id="forgot_email" name="email" type="email" value={s} onChange={b => i(b.target.value)} required={!0} disabled={o} placeholder="Enter your email address" className="block w-full pl-10 pr-3 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all outline-none disabled:opacity-60 disabled:cursor-not-allowed" /></div>{f.email && <p className="text-sm text-red-600 mt-1">{String(f.email)}</p>}</div><div className="flex flex-col gap-3"><button type="submit" disabled={o} className="w-full bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold py-3.5 px-4 rounded-lg hover:from-red-700 hover:to-orange-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]">{o ? <span className="flex items-center justify-center gap-2"><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" aria-hidden={!0}><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>Sending Reset Link...</span> : "Send Reset Link"}</button><div className="text-center"><button type="button" onClick={() => e ? e() : window.location.href = "/login"} className="inline-flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-700 transition-colors"><ArrowLeft className="w-4 h-4" />Back to Sign In</button></div></div></div></form><div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4"><p className="text-sm text-blue-800"><strong>Need help?</strong> If you don't receive an email within a few minutes, please check your spam folder or contact our support team at <strong>1800 2121 833</strong></p></div></div></div></div></div>;
}
