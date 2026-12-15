import React from 'react';
import { User, Mail, Save } from 'lucide-react';
import { API_BASE } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function EditProfile() {
  const {
      fetchWithAuth: e
    } = useAuth(),
    [t, s] = React.useState({
      username: "",
      email: "",
      first_name: "",
      last_name: ""
    }),
    [i, o] = React.useState(!0),
    [l, u] = React.useState(!1),
    [p, f] = React.useState(null),
    [m, y] = React.useState({});
  React.useEffect(() => {
    let S = !0;
    async function E() {
      try {
        const R = await e(`${API_BASE}/api/auth/profile/`, {
          method: "GET",
          headers: {
            Accept: "application/json"
          }
        });
        let _ = null;
        try {
          _ = await R.json();
        } catch {
          if (!R.ok) throw new Error("Failed to load profile (non-JSON response).");
        }
        if (!R.ok) throw _ || new Error("Failed to fetch profile.");
        S && _ && (s({
          username: _.username || "",
          email: _.email || "",
          first_name: _.first_name || "",
          last_name: _.last_name || ""
        }), y({}), f(null));
      } catch (R) {
        if (console.error("Failed to fetch profile", R), S) if (R && typeof R == "object" && !Array.isArray(R)) {
          const _ = R.non_field_errors || R.detail || R.message;
          f(_ || "Failed to load profile."), y(R);
        } else f(R.message || String(R) || "Failed to load profile.");
      } finally {
        S && o(!1);
      }
    }
    return E(), () => {
      S = !1;
    };
  }, [e]);
  const j = S => s(E => ({
    ...E,
    [S.target.name]: S.target.value
  }));
  async function b(S) {
    S.preventDefault(), u(!0), f(null), y({});
    try {
      console.log("Outgoing profile payload:", t);
      const E = await e(`${API_BASE}/api/auth/profile/edit/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(t)
      });
      let R = null;
      try {
        R = await E.json();
      } catch {
        if (!E.ok) throw new Error("Update failed (non-JSON response).");
      }
      if (!E.ok) throw R || new Error("Update failed.");
      R && typeof R == "object" && s({
        username: R.username || "",
        email: R.email || "",
        first_name: R.first_name || "",
        last_name: R.last_name || ""
      }), f("Profile updated.");
    } catch (E) {
      if (console.error("Save failed", E), E && typeof E == "object" && !Array.isArray(E)) {
        y(E);
        const R = E.non_field_errors || E.detail;
        f(R || "Please fix the errors below.");
      } else f(E.message || String(E) || "Update failed.");
    } finally {
      u(!1);
    }
  }
  return i ? <div className="p-6">Loading profile…</div> : <form onSubmit={b} className="grid grid-cols-1 gap-4 max-w-2xl" aria-busy={l ? "true" : "false"}><div><label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">Username</label><div className="relative"><User aria-hidden={!0} className="absolute left-3 top-3 h-4 w-4 text-gray-400" /><input id="username" name="username" value={t.username} onChange={j} required={!0} disabled={l} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition disabled:opacity-60" /></div>{m.username && <div className="text-sm text-red-600 mt-1">{String(m.username)}</div>}</div><div><label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label><div className="relative"><Mail aria-hidden={!0} className="absolute left-3 top-3 h-4 w-4 text-gray-400" /><input id="email" name="email" type="email" value={t.email} onChange={j} required={!0} disabled={l} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition disabled:opacity-60" /></div>{m.email && <div className="text-sm text-red-600 mt-1">{String(m.email)}</div>}</div><div><label htmlFor="first_name" className="block text-sm font-medium text-gray-700 mb-1">First name</label><input id="first_name" name="first_name" value={t.first_name} onChange={j} disabled={l} className="w-full pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition disabled:opacity-60" />{m.first_name && <div className="text-sm text-red-600 mt-1">{String(m.first_name)}</div>}</div><div><label htmlFor="last_name" className="block text-sm font-medium text-gray-700 mb-1">Last name</label><input id="last_name" name="last_name" value={t.last_name} onChange={j} disabled={l} className="w-full pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition disabled:opacity-60" />{m.last_name && <div className="text-sm text-red-600 mt-1">{String(m.last_name)}</div>}</div><div className="flex items-center gap-3 mt-2"><button type="submit" disabled={l} className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold disabled:opacity-50">{l ? "Saving…" : <><Save className="inline-block mr-2 h-4 w-4" /> Save</>}</button><div aria-live="polite" className="text-sm text-gray-600">{p}</div></div></form>;
}
