import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  ClipboardList,
  CreditCard,
  FileCheck2,
  LayoutDashboard,
  Lock,
  LogOut,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { endpoints } from '../api/client';
import Head from '../components/Head';
import EditProfile from '../components/EditProfile';
import MyPlans from '../components/MyPlans';
import ChangePassword from './ChangePassword';

export default function MyAccount() {
  const { user, setUser, loading, ready, logout, fetchWithAuth } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = React.useState('overview');
  const [dashboard, setDashboard] = React.useState(null);
  const [dashLoading, setDashLoading] = React.useState(true);
  const [policyRows, setPolicyRows] = React.useState([]);

  React.useEffect(() => {
    if (ready && !loading && !user) {
      navigate('/login', { replace: true });
    }
  }, [ready, loading, user, navigate]);

  React.useEffect(() => {
    if (!user || typeof fetchWithAuth !== 'function') {
      setDashLoading(false);
      return;
    }
    let active = true;
    setDashLoading(true);
    fetchWithAuth(endpoints.customerDashboard())
      .then(async (res) => {
        if (!active) return;
        const payload = await res.json().catch(() => null);
        if (res.ok && payload?.res === 'success' && payload?.data) {
          setDashboard(payload.data);
        }
      })
      .catch(() => {
        if (active) setDashboard(null);
      })
      .finally(() => {
        if (active) setDashLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user?.id, fetchWithAuth]);

  if (!ready || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center space-y-2">
          <div
            className="w-10 h-10 rounded-full border-4 border-t-transparent animate-spin mx-auto"
            style={{ borderColor: '#044b90', borderTopColor: 'transparent' }}
          />
          <p className="text-sm font-semibold text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const liveCustomer = dashboard?.customer || user;
  const displayName =
    liveCustomer.name ||
    [liveCustomer.first_name, liveCustomer.last_name].filter(Boolean).join(' ').trim() ||
    liveCustomer.email ||
    'Customer';
  const initials =
    displayName
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('') || 'HA';
  const memberSince = liveCustomer.date_joined
    ? new Date(liveCustomer.date_joined).toLocaleDateString('en-IN')
    : '—';

  const stats = dashboard?.stats || {};
  const activePlansVal =
    stats.active_plans ?? policyRows.filter((p) => String(p.status).toLowerCase() === 'active').length;
  const totalPoliciesVal = stats.total_policies ?? policyRows.length;
  const sosNumber = dashboard?.support?.sos_number || '1800 212 1833';
  const sosHref = `tel:${String(sosNumber).replace(/\s+/g, '')}`;
  const recentClaims = Array.isArray(dashboard?.recent_claims) ? dashboard.recent_claims : [];
  const recentRequests = Array.isArray(dashboard?.recent_requests) ? dashboard.recent_requests : [];

  const handleLogout = async () => {
    try {
      if (typeof logout === 'function') {
        await logout();
      }
    } catch {
      // ignore
    } finally {
      navigate('/login');
    }
  };

  const navItems = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'plans', label: 'My Plans & Orders', icon: CreditCard },
    { id: 'edit', label: 'Edit Profile', icon: User },
    { id: 'changePassword', label: 'Change Password', icon: Lock },
  ];

  return (
    <>
      <Head
        title="Customer Dashboard - Hindustan Assistance"
        description="Manage your RSA membership plans, request 24x7 roadside assistance, and update your profile."
      />

      <style>{`
        .hra-dash-hero {
          background: linear-gradient(135deg, #044b90 0%, #0f172a 100%);
          color: #ffffff;
          border-radius: 22px;
          padding: 24px;
          box-shadow: 0 18px 40px rgba(4, 75, 144, 0.22);
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        @media (min-width: 1024px) {
          .hra-dash-hero {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            padding: 28px 32px;
          }
        }
        .hra-dash-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
          margin-top: 24px;
        }
        @media (min-width: 1024px) {
          .hra-dash-layout {
            grid-template-columns: 270px 1fr;
            align-items: start;
          }
        }
        .hra-dash-card {
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 18px;
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
        }
        .hra-dash-kpi-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 16px;
        }
        @media (min-width: 640px) {
          .hra-dash-kpi-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1280px) {
          .hra-dash-kpi-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        .hra-dash-quick-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 14px;
        }
        @media (min-width: 640px) {
          .hra-dash-quick-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        .hra-dash-quick-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding: 16px 18px;
          border-radius: 16px;
          background-color: #f8fafc;
          border: 1px solid #e2e8f0;
          text-decoration: none;
          transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .hra-dash-quick-card:hover {
          transform: translateY(-2px);
          border-color: #044b90;
          background-color: #ffffff;
          box-shadow: 0 10px 22px rgba(4, 75, 144, 0.1);
        }
        .hra-dash-sidebar {
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 18px;
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .hra-dash-nav-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 12px;
          font-size: 13.5px;
          font-weight: 600;
          color: #334155;
          background-color: transparent;
          border: 1px solid transparent;
          cursor: pointer;
          text-align: left;
          transition: background-color 0.15s ease, color 0.15s ease, transform 0.15s ease;
        }
        .hra-dash-nav-btn:hover {
          background-color: #f1f5f9;
          color: #0f172a;
        }
        .hra-dash-nav-btn.is-active {
          background: linear-gradient(135deg, #044b90 0%, #1e3a8a 100%);
          color: #ffffff;
          box-shadow: 0 8px 18px rgba(4, 75, 144, 0.25);
        }
        .hra-dash-logout-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 12px;
          font-size: 13.5px;
          font-weight: 700;
          color: #dc2626;
          background-color: #fef2f2;
          border: 1px solid #fecaca;
          cursor: pointer;
          text-align: left;
          transition: background-color 0.15s ease, color 0.15s ease;
        }
        .hra-dash-logout-btn:hover {
          background-color: #dc2626;
          color: #ffffff;
          border-color: #dc2626;
        }
      `}</style>

      <div className="min-h-screen py-8 sm:py-10" style={{ backgroundColor: '#f1f5f9' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Hero Banner */}
          <div className="hra-dash-hero">
            <div className="flex items-center gap-4 min-w-0">
              <div
                style={{
                  width: '58px',
                  height: '58px',
                  borderRadius: '18px',
                  background: 'linear-gradient(135deg, #e61e26 0%, #f59e0b 100%)',
                  color: '#ffffff',
                  fontSize: '20px',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 8px 20px rgba(230, 30, 38, 0.35)',
                }}
              >
                {initials}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  {liveCustomer.unique_id && (
                    <span
                      className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full"
                      style={{ backgroundColor: 'rgba(34, 197, 94, 0.2)', color: '#86efac', fontSize: '11px' }}
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>{liveCustomer.unique_id}</span>
                    </span>
                  )}
                  {liveCustomer.membership_status && (
                    <span
                      className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                      style={{ backgroundColor: 'rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '11px' }}
                    >
                      {liveCustomer.membership_status}
                    </span>
                  )}
                  <span className="text-xs" style={{ color: '#cbd5e1' }}>
                    Joined {memberSince}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold truncate">Welcome back, {displayName}</h1>
                <p className="text-xs sm:text-sm truncate" style={{ color: '#cbd5e1' }}>
                  {[liveCustomer.email, liveCustomer.phone].filter(Boolean).join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={sosHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.14)',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.2)',
                }}
              >
                <Phone className="w-4 h-4" />
                <span>SOS: {sosNumber}</span>
              </a>
              <Link
                to="/rsa-calculator"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-md transition-all"
                style={{ backgroundColor: '#e61e26', color: '#ffffff' }}
              >
                <Truck className="w-4 h-4" />
                <span>Book Emergency RSA</span>
              </Link>
            </div>
          </div>

          {/* Sidebar + Main Content */}
          <div className="hra-dash-layout">
            {/* Sidebar Navigation */}
            <aside className="hra-dash-sidebar lg:sticky lg:top-24">
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#94a3b8',
                  padding: '4px 10px 6px',
                }}
              >
                Account Menu
              </div>
              {navItems.map((item) => {
                const IconComp = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`hra-dash-nav-btn ${isActive ? 'is-active' : ''}`}
                  >
                    <span className="flex items-center gap-2.5">
                      <IconComp className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    {isActive && <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-90" />}
                  </button>
                );
              })}

              <div style={{ marginTop: '10px', paddingTop: '12px', borderTop: '1px solid #e2e8f0' }}>
                <button type="button" onClick={handleLogout} className="hra-dash-logout-btn">
                  <LogOut className="w-4 h-4 shrink-0" />
                  <span>Logout</span>
                </button>
              </div>
            </aside>

            {/* Main Panel */}
            <main className="space-y-6">
              {activeTab === 'overview' && (
                <>
                  {/* Live CRM KPI Cards */}
                  <div className="hra-dash-kpi-grid">
                    {[
                      {
                        label: 'Active RSA Plans',
                        value: dashLoading && policyRows.length === 0 ? '—' : String(activePlansVal),
                        icon: ShieldCheck,
                        bg: '#eff6ff',
                        color: '#044b90',
                      },
                      {
                        label: 'Total Policies',
                        value: dashLoading && policyRows.length === 0 ? '—' : String(totalPoliciesVal),
                        icon: CreditCard,
                        bg: '#fef2f2',
                        color: '#e61e26',
                      },
                      {
                        label: 'Total Claims',
                        value: dashLoading ? '—' : String(stats.total_claims ?? 0),
                        icon: FileCheck2,
                        bg: '#fffbeb',
                        color: '#d97706',
                      },
                      {
                        label: 'RSA Requests',
                        value: dashLoading ? '—' : String(stats.total_requests ?? 0),
                        icon: ClipboardList,
                        bg: '#f0fdf4',
                        color: '#15803d',
                      },
                    ].map((kpi) => {
                      const KpiIcon = kpi.icon;
                      return (
                        <div key={kpi.label} className="hra-dash-card p-5 flex items-center gap-4">
                          <div
                            style={{
                              width: '46px',
                              height: '46px',
                              borderRadius: '14px',
                              backgroundColor: kpi.bg,
                              color: kpi.color,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            <KpiIcon className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-gray-500">{kpi.label}</div>
                            <div className="text-xl font-extrabold text-gray-900 truncate">{kpi.value}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Quick Actions */}
                  <div className="hra-dash-card p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <h2 className="text-lg font-extrabold text-gray-900">Quick Roadside Actions</h2>
                      <span className="text-xs font-semibold text-gray-500">
                        Helpline: {dashboard?.support?.dispatch_number || '9512245678'}
                      </span>
                    </div>
                    <div className="hra-dash-quick-grid">
                      {[
                        {
                          title: 'RSA Cost Calculator',
                          desc: 'Find nearby partners & instant estimate',
                          to: '/rsa-calculator',
                          icon: Calculator,
                          color: '#044b90',
                          bg: '#eff6ff',
                        },
                        {
                          title: 'Explore RSA Plans',
                          desc: 'Annual 2W, 4W & EV protection plans',
                          to: '/plans',
                          icon: ShieldCheck,
                          color: '#e61e26',
                          bg: '#fef2f2',
                        },
                        {
                          title: 'Service Network',
                          desc: 'Check active hubs across India',
                          to: '/service-network',
                          icon: MapPin,
                          color: '#059669',
                          bg: '#f0fdf4',
                        },
                        {
                          title: 'Claims & Reimbursement',
                          desc: 'Submit or track your RSA claim',
                          to: '/claims',
                          icon: FileCheck2,
                          color: '#d97706',
                          bg: '#fffbeb',
                        },
                      ].map((act) => {
                        const ActIcon = act.icon;
                        return (
                          <Link key={act.title} to={act.to} className="hra-dash-quick-card group">
                            <div className="flex items-center gap-3.5 min-w-0">
                              <div
                                style={{
                                  width: '42px',
                                  height: '42px',
                                  borderRadius: '12px',
                                  backgroundColor: act.bg,
                                  color: act.color,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  flexShrink: 0,
                                }}
                              >
                                <ActIcon className="w-5 h-5" />
                              </div>
                              <div className="min-w-0">
                                <div className="font-bold text-sm text-gray-900 truncate">{act.title}</div>
                                <div className="text-xs text-gray-500 truncate">{act.desc}</div>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-primary shrink-0" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* My Plans Summary */}
                  <div className="hra-dash-card p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <h2 className="text-lg font-extrabold text-gray-900">Your Recent Plans &amp; Policies</h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab('plans')}
                        className="text-xs font-bold text-primary hover:underline"
                      >
                        View All →
                      </button>
                    </div>
                    <MyPlans onLoaded={setPolicyRows} />
                  </div>

                  {/* Live Claims & RSA Requests */}
                  {(recentClaims.length > 0 || recentRequests.length > 0) && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {recentClaims.length > 0 && (
                        <div className="hra-dash-card p-5 sm:p-6">
                          <h2 className="text-base font-extrabold text-gray-900 mb-3">Recent Claims</h2>
                          <div className="space-y-3">
                            {recentClaims.map((clm) => (
                              <div
                                key={clm.id}
                                className="p-3.5 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-between gap-3"
                              >
                                <div className="min-w-0">
                                  <div className="font-bold text-sm text-gray-900 truncate">
                                    {clm.claim_id} · {clm.claim_type}
                                  </div>
                                  <div className="text-xs text-gray-500 truncate">
                                    {clm.location || 'India'}
                                    {clm.incident_date
                                      ? ` · ${new Date(clm.incident_date).toLocaleDateString('en-IN')}`
                                      : ''}
                                  </div>
                                </div>
                                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-primary shrink-0">
                                  {clm.status}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {recentRequests.length > 0 && (
                        <div className="hra-dash-card p-5 sm:p-6">
                          <h2 className="text-base font-extrabold text-gray-900 mb-3">Recent RSA Requests</h2>
                          <div className="space-y-3">
                            {recentRequests.map((req) => (
                              <div
                                key={req.id}
                                className="p-3.5 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-between gap-3"
                              >
                                <div className="min-w-0">
                                  <div className="font-bold text-sm text-gray-900 truncate">{req.complaint_id}</div>
                                  <div className="text-xs text-gray-500 truncate">
                                    {req.pickup_location || 'Pickup'} → {req.drop_location || 'Drop'}
                                  </div>
                                </div>
                                <div className="text-right shrink-0">
                                  <div className="text-xs font-extrabold text-primary">
                                    ₹{Number(req.estimated_amount || 0).toLocaleString('en-IN')}
                                  </div>
                                  <div className="text-xs text-gray-500">{req.status}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}

              {activeTab === 'plans' && (
                <div className="hra-dash-card p-5 sm:p-6">
                  <MyPlans />
                </div>
              )}

              {activeTab === 'edit' && (
                <div className="hra-dash-card p-5 sm:p-6">
                  <EditProfile />
                </div>
              )}

              {activeTab === 'changePassword' && (
                <div className="hra-dash-card p-5 sm:p-6">
                  <ChangePassword />
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </>
  );
}
