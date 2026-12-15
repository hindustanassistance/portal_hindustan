import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Lock, CheckCircle2 as CircleCheckBig, AlertCircle as CircleAlert, EyeOff, Eye } from 'lucide-react';
import { api } from '../api/client';

export default function SetPassword() {
  const {
      uidb64: e,
      token: t
    } = useParams(),
    s = useNavigate(),
    [i, o] = React.useState(""),
    [l, u] = React.useState(""),
    [p, f] = React.useState(""),
    [m, y] = React.useState(""),
    [j, b] = React.useState(!1),
    [S, E] = React.useState(!1),
    [R, _] = React.useState(!1),
    A = () => !e || !t ? (f("Invalid or missing link parameters."), y("error"), !1) : !i || !l ? (f("Please enter and confirm your new password."), y("error"), !1) : i.length < 8 ? (f("Password must be at least 8 characters."), y("error"), !1) : i !== l ? (f("Passwords do not match."), y("error"), !1) : !0,
    N = async k => {
      if (k.preventDefault(), f(""), y(""), !!A()) {
        b(!0);
        try {
          const P = (await api.post("/api/set-new-password/", {
            uidb64: e,
            token: t,
            new_password: i,
            new_password2: l
          })).data;
          P && P.ok ? (f("Password set — redirecting to login..."), y("success"), setTimeout(() => s("/login"), 1200)) : (f(P.error || "Unexpected response from server"), y("error"));
        } catch (T) {
          if (T.response && T.response.data) {
            const P = T.response.data;
            f(P.error || JSON.stringify(P));
          } else f("Network error. Please try again.");
          y("error");
        } finally {
          b(!1);
        }
      }
    };
  return <div className="min-h-screen bg-white"><div className="flex items-center justify-center px-4 py-12 lg:py-20"><div className="w-full max-w-md"><div className="bg-white rounded-2xl shadow-2xl p-8 border-t-4 border-red-600"><div className="flex justify-center mb-6"><div className="w-16 h-16 bg-gradient-to-br from-red-600 to-orange-500 rounded-full flex items-center justify-center"><Lock className="w-8 h-8 text-white" /></div></div><div className="text-center mb-8"><h2 className="text-3xl font-bold text-gray-900 mb-2">Set New Password</h2><p className="text-gray-600">Create a strong password for your account</p></div>{p && <div className={`mb-6 rounded-lg p-4 flex items-start gap-3 border-l-4 ${m === "success" ? "bg-green-50 border-green-600" : "bg-red-50 border-red-600"}`}>{m === "success" ? <CircleCheckBig className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" /> : <CircleAlert className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />}<p className={`text-sm ${m === "success" ? "text-green-800" : "text-red-800"}`}>{p}</p></div>}<form onSubmit={N} className="space-y-5"><div><label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">New Password</label><div className="relative"><div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Lock className="h-5 w-5 text-gray-400" /></div><input id="password" type={S ? "text" : "password"} value={i} onChange={k => o(k.target.value)} placeholder="Enter new password" required={!0} minLength={8} className="block w-full pl-10 pr-10 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all outline-none" /><button type="button" onClick={() => E(!S)} className="absolute inset-y-0 right-0 pr-3 flex items-center" tabIndex={-1}>{S ? <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" /> : <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />}</button></div><p className="text-xs text-gray-500 mt-1">Must be at least 8 characters</p></div><div><label htmlFor="password2" className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label><div className="relative"><div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Lock className="h-5 w-5 text-gray-400" /></div><input id="password2" type={R ? "text" : "password"} value={l} onChange={k => u(k.target.value)} placeholder="Confirm your password" required={!0} minLength={8} className="block w-full pl-10 pr-10 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all outline-none" /><button type="button" onClick={() => _(!R)} className="absolute inset-y-0 right-0 pr-3 flex items-center" tabIndex={-1}>{R ? <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" /> : <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />}</button></div></div>{i && <div className="space-y-2"><div className="flex items-center gap-2 text-xs"><div className={`h-2 flex-1 rounded-full ${i.length < 8 ? "bg-red-200" : i.length < 12 ? "bg-yellow-200" : "bg-green-200"}`}><div className={`h-full rounded-full transition-all ${i.length < 8 ? "w-1/3 bg-red-500" : i.length < 12 ? "w-2/3 bg-yellow-500" : "w-full bg-green-500"}`} /></div><span className={`font-semibold ${i.length < 8 ? "text-red-600" : i.length < 12 ? "text-yellow-600" : "text-green-600"}`}>{i.length < 8 ? "Weak" : i.length < 12 ? "Good" : "Strong"}</span></div></div>}<button type="submit" disabled={j} className="w-full bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold py-3.5 px-4 rounded-lg hover:from-red-700 hover:to-orange-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]">{j ? <span className="flex items-center justify-center gap-2"><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>Setting Password...</span> : "Set Password"}</button></form><div className="mt-6 pt-6 border-t border-gray-200"><p className="text-xs text-gray-500 text-center">Remember your password? <button type="button" onClick={() => s("/login")} className="font-bold text-red-600 hover:text-red-700">Sign In</button></p></div></div><div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4"><p className="text-sm text-blue-800"><strong>Security Tip:</strong> Use a strong password with a mix of letters, numbers, and special characters.</p></div></div></div></div>;
}
