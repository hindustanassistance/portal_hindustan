import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle as CircleAlert, Mail, Lock, EyeOff, Eye } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [e, t] = React.useState(""),
    [s, i] = React.useState(""),
    [o, l] = React.useState(null),
    [u, p] = React.useState(!1),
    [f, m] = React.useState(!1),
    [y, j] = React.useState(!1),
    [b, S] = React.useState(!1),
    [E, R] = React.useState(null),
    {
      login: _
    } = useAuth(),
    {
      register: A,
      user: N,
      ready: k
    } = useAuth(),
    T = useNavigate();
  async function P(D) {
    var F, V;
    if (D.preventDefault(), R(null), !b) {
      R("Consent is required to continue.");
      return;
    }
    p(!0), l(null);
    try {
      await _({
        email: e,
        password: s,
        remember: y,
        communication_consent: !0,
        communication_consent_at: new Date().toISOString()
      }), T("/my-account");
    } catch (K) {
      l(((V = (F = K == null ? void 0 : K.response) == null ? void 0 : F.data) == null ? void 0 : V.detail) || K.message || "Login failed");
    } finally {
      p(!1);
    }
  }
  return React.useEffect(() => {
    k && N && T("/my-account", {
      replace: !0
    });
  }, [k, N, T]), <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4"><div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center"><div className="hidden lg:block"><div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-12 text-white shadow-2xl"><div className="mb-8"><div className="text-4xl font-bold mb-2">Hindustan Assistance</div><div className="text-orange-100 text-lg">24/7 Roadside Assistance & Towing Service</div></div><div className="space-y-6 mt-12"><div className="flex items-start gap-4"><div className="bg-white bg-opacity-20 rounded-full p-3 mt-1"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg></div><div><div className="font-semibold text-lg mb-1">24/7 Emergency Support</div><div className="text-orange-100">Round the clock assistance whenever you need</div></div></div><div className="flex items-start gap-4"><div className="bg-white bg-opacity-20 rounded-full p-3 mt-1"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg></div><div><div className="font-semibold text-lg mb-1">Nationwide Coverage</div><div className="text-orange-100">Available across all major cities in India</div></div></div><div className="flex items-start gap-4"><div className="bg-white bg-opacity-20 rounded-full p-3 mt-1"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg></div><div><div className="font-semibold text-lg mb-1">Trusted Service</div><div className="text-orange-100">Over 10,000+ satisfied customers</div></div></div></div><div className="mt-12 pt-8 border-t border-white border-opacity-20"><div className="text-orange-100 text-sm">Trusted by leading insurance companies</div></div></div></div><div className="w-full"><div className="bg-white rounded-2xl shadow-xl p-5 sm:p-8 lg:p-10"><div className="lg:hidden text-center mb-6"><div className="text-2xl font-bold text-gray-800 mb-1">Hindustan Assistance</div><div className="text-sm text-gray-600">24/7 Roadside Support</div></div><form onSubmit={P}><div><h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back!</h2><p className="text-gray-600 mb-8">Sign in to access your account</p>{o && <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3"><CircleAlert className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" /><div className="flex-1"><div className="text-sm font-medium text-red-800">Login Failed</div><div className="text-sm text-red-700 mt-1">{o}</div></div></div>}<div className="space-y-5"><div><label className="block text-sm font-medium text-gray-700 mb-2">Email</label><div className="relative"><Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" /><input type="email" value={e} onChange={D => t(D.target.value)} placeholder="Enter your email" required={!0} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition" /></div></div><div><label className="block text-sm font-medium text-gray-700 mb-2">Password</label><div className="relative"><Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" /><input type={f ? "text" : "password"} value={s} onChange={D => i(D.target.value)} placeholder="Enter your password" required={!0} className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition" /><button type="button" onClick={() => m(!f)} className="absolute right-3 top-1/2 transform -translate-y-1/2" aria-label={f ? "Hide password" : "Show password"}>{f ? <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" /> : <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />}</button></div></div><div className="flex items-center justify-between"><label className="flex items-center cursor-pointer"><input type="checkbox" checked={y} onChange={D => j(D.target.checked)} className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500" /><span className="ml-2 text-sm text-gray-600">Remember me</span></label><button type="button" onClick={() => T("/forgot-password")} className="text-sm text-orange-600 hover:text-orange-700 font-medium">Forgot Password?</button></div><div><label className="flex items-start gap-2 text-sm text-gray-700 cursor-pointer"><input type="checkbox" checked={b} onChange={D => {
                      S(D.target.checked), D.target.checked && R(null);
                    }} className="mt-1 w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500" /><span>By providing your contact information, you consent to receive promotional and transactional communications from us via SMS, Email, RCS and WhatsApp.</span></label>{E && <p className="text-red-500 text-sm mt-1">{E}</p>}</div><button type="submit" disabled={u || !b} className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white py-3 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">{u ? <><svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>Logging in...</> : "Sign In"}</button></div><div className="mt-8 text-center"><span className="text-gray-600 text-sm">Don't have an account? </span><button type="button" onClick={() => T("/register")} className="text-orange-600 hover:text-orange-700 font-semibold text-sm">Register Now</button></div></div></form><div className="mt-6 text-center text-sm text-gray-600"><div className="flex items-center justify-center gap-2 flex-wrap"><svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg><span>Secure & Encrypted</span><span className="text-gray-400">•</span><span>ISO Certified</span></div></div></div></div></div></div>;
}
