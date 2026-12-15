import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, CreditCard, Lock, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import EditProfile from '../components/EditProfile';
import MyPlans from '../components/MyPlans';
import ChangePassword from './ChangePassword';

export default function MyAccount() {
  const {
      user: e,
      loading: t,
      logout: s
    } = useAuth(),
    i = useNavigate(),
    [o, l] = React.useState("plans");
  if (React.useEffect(() => {
    !t && !e && i("/login");
  }, [t, e, i]), t) return <div className="min-h-screen flex items-center justify-center">Loading account...</div>;
  if (!e) return null;
  const u = e != null && e.date_joined ? new Date(e.date_joined).toLocaleDateString() : "—",
    p = async () => {
      try {
        typeof s == "function" && (await s());
      } catch {} finally {
        i("/login");
      }
    };
  return <div className="min-h-screen bg-gray-50 p-4 sm:p-6"><div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8"><aside className="col-span-1 lg:col-span-1 bg-white rounded-xl shadow p-4 sm:p-6"><div className="flex items-center gap-4"><div className="bg-orange-100 rounded-full p-3 shrink-0"><User className="h-6 w-6 text-orange-600" /></div><div className="min-w-0"><div className="font-semibold break-words">{(e == null ? void 0 : e.username) || (e == null ? void 0 : e.email)}</div><div className="text-sm text-gray-500">Member since {u}</div></div></div><nav className="mt-6 space-y-2" aria-label="Account navigation"><button type="button" aria-current={o === "plans" ? "true" : "false"} onClick={() => l("plans")} className={`w-full text-left p-3 rounded-lg transition ${o === "plans" ? "bg-orange-50 ring-1 ring-orange-200" : "hover:bg-gray-50"}`}><div className="flex items-center gap-3"><CreditCard className="h-4 w-4 text-orange-500" /><span>My Plans</span></div></button><button type="button" aria-current={o === "edit" ? "true" : "false"} onClick={() => l("edit")} className={`w-full text-left p-3 rounded-lg transition ${o === "edit" ? "bg-orange-50 ring-1 ring-orange-200" : "hover:bg-gray-50"}`}><div className="flex items-center gap-3"><User className="h-4 w-4 text-orange-500" /><span>Edit Profile</span></div></button><button type="button" aria-current={o === "changePassword" ? "true" : "false"} onClick={() => l("changePassword")} className={`w-full text-left p-3 rounded-lg transition ${o === "changePassword" ? "bg-orange-50 ring-1 ring-orange-200" : "hover:bg-gray-50"}`}><div className="flex items-center gap-3"><Lock className="h-4 w-4 text-orange-500" /><span>Change Password</span></div></button><button type="button" onClick={p} className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition"><div className="flex items-center gap-3"><LogOut className="h-4 w-4 text-orange-500" /><span>Logout</span></div></button></nav></aside><main className="col-span-1 lg:col-span-3"><div className="bg-white rounded-xl shadow p-4 sm:p-6">{o === "plans" && <MyPlans />}{o === "edit" && <EditProfile />}{o === "changePassword" && <ChangePassword />}</div></main></div></div>;
}
