import React from 'react';
import { Lock, Save, Check } from 'lucide-react';
import { API_BASE } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function ChangePassword() {
  const {
      fetchWithAuth: e
    } = useAuth(),
    [t, s] = React.useState({
      old_password: "",
      new_password: "",
      new_password2: ""
    }),
    [i, o] = React.useState(!1),
    [l, u] = React.useState(null),
    [p, f] = React.useState({}),
    m = j => s(b => ({
      ...b,
      [j.target.name]: j.target.value
    }));
  async function y(j) {
    if (j.preventDefault(), o(!0), u(null), f({}), !t.old_password || !t.new_password) {
      u("Please fill all fields."), o(!1);
      return;
    }
    if (t.new_password !== t.new_password2) {
      u("New passwords do not match."), o(!1);
      return;
    }
    if (t.new_password.length < 8) {
      u("New password must be at least 8 characters."), o(!1);
      return;
    }
    try {
      console.log("Change password payload:", {
        ...t
      });
      const b = await e(`${API_BASE}/api/change-password/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(t)
      });
      let S = null;
      try {
        S = await b.json();
      } catch {
        if (!b.ok) throw new Error("Server error (non-JSON response).");
      }
      if (!b.ok) throw S || new Error("Failed to change password.");
      u("Password changed successfully."), f({}), s({
        old_password: "",
        new_password: "",
        new_password2: ""
      });
    } catch (b) {
      if (console.error("Change password failed", b), b && typeof b == "object" && !Array.isArray(b)) {
        f(b);
        const S = b.non_field_errors || b.detail || b.old_password || b.new_password;
        u(S || "Please fix the errors below.");
      } else u(b.message || String(b) || "Failed to change password.");
    } finally {
      o(!1);
    }
  }
  return <form onSubmit={y} className="grid grid-cols-1 gap-4 max-w-2xl" aria-busy={i ? "true" : "false"}><div><label htmlFor="old_password" className="block text-sm font-medium text-gray-700 mb-1">Current password</label><div className="relative"><Lock aria-hidden={!0} className="absolute left-3 top-3 h-4 w-4 text-gray-400" /><input id="old_password" name="old_password" type="password" value={t.old_password} onChange={m} required={!0} disabled={i} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition disabled:opacity-60" /></div>{p.old_password && <div className="text-sm text-red-600 mt-1">{String(p.old_password)}</div>}</div><div><label htmlFor="new_password" className="block text-sm font-medium text-gray-700 mb-1">New password</label><div className="relative"><Lock aria-hidden={!0} className="absolute left-3 top-3 h-4 w-4 text-gray-400" /><input id="new_password" name="new_password" type="password" value={t.new_password} onChange={m} required={!0} minLength={8} disabled={i} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition disabled:opacity-60" /></div>{p.new_password && <div className="text-sm text-red-600 mt-1">{String(p.new_password)}</div>}</div><div><label htmlFor="new_password2" className="block text-sm font-medium text-gray-700 mb-1">Confirm new password</label><div className="relative"><Lock aria-hidden={!0} className="absolute left-3 top-3 h-4 w-4 text-gray-400" /><input id="new_password2" name="new_password2" type="password" value={t.new_password2} onChange={m} required={!0} minLength={8} disabled={i} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition disabled:opacity-60" /></div></div><div className="flex items-center gap-3 mt-2"><button type="submit" disabled={i} className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold disabled:opacity-50">{i ? "Saving…" : <><Save className="inline-block mr-2 h-4 w-4" /> Save</>}</button><div aria-live="polite" className="text-sm">{l && <div className="flex items-center gap-2">{l && l.toLowerCase().includes("success") ? <Check className="h-4 w-4 text-green-600" /> : null}<span className={`text-sm ${l && l.toLowerCase().includes("success") ? "text-green-700" : "text-red-600"}`}>{l}</span></div>}</div></div></form>;
}
