import React from 'react';
import { Link } from 'react-router-dom';
import { FileDown, Loader2, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { endpoints } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function MyPlans({ onLoaded }) {
  const { fetchWithAuth } = useAuth();
  const [policies, setPolicies] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [downloadingId, setDownloadingId] = React.useState(null);
  const [error, setError] = React.useState(null);

  const handleDownloadPdf = async (pol) => {
    setDownloadingId(pol.id);
    try {
      const targetUrl = endpoints.policyPdf(pol.id);
      const res = await fetchWithAuth(targetUrl, { method: 'GET' });
      if (!res.ok) {
        throw new Error('Unable to download policy PDF right now.');
      }
      const blob = await res.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      const safeName = String(pol.policy_no || pol.id).replace(/[^A-Za-z0-9\-_]/g, '');
      link.download = `Policy-${safeName}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      toast.error(err?.message || 'Failed to download Policy PDF.');
    } finally {
      setDownloadingId(null);
    }
  };

  React.useEffect(() => {
    let active = true;
    async function loadPolicies() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchWithAuth(endpoints.customerPolicies());
        const payload = await res.json().catch(() => null);
        if (!res.ok || payload?.res !== 'success') {
          throw new Error(payload?.msg || 'Failed to load your policies.');
        }
        if (active) {
          const rows = Array.isArray(payload.data) ? payload.data : [];
          setPolicies(rows);
          if (typeof onLoaded === 'function') {
            onLoaded(rows);
          }
        }
      } catch (err) {
        if (active) {
          setPolicies([]);
          setError(err?.message || 'Failed to load policies. Please try again.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    loadPolicies();
    return () => {
      active = false;
    };
  }, [fetchWithAuth]);

  if (loading) {
    return <div className="p-6 text-sm text-gray-500">Loading your RSA plans...</div>;
  }

  if (error) {
    return <div className="p-6 text-sm text-red-600">{error}</div>;
  }

  if (policies.length === 0) {
    return (
      <div className="p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-300 space-y-3">
        <ShieldCheck className="w-10 h-10 text-gray-400 mx-auto" />
        <div className="font-bold text-gray-800">No RSA plans found yet</div>
        <p className="text-sm text-gray-500">
          Protect your vehicle with 24×7 roadside assistance across India.
        </p>
        <Link
          to="/plans"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white"
          style={{ backgroundColor: '#044b90' }}
        >
          Explore RSA Plans
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {policies.map((pol) => {
        const isActive = pol.status === 'active';
        return (
          <div
            key={pol.id}
            className="p-4 sm:p-5 rounded-xl border border-gray-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-sm transition-shadow"
          >
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-extrabold text-gray-900 text-base">{pol.plan_name}</span>
                <span
                  className="text-xs font-bold px-2.5 py-0.5 rounded-full uppercase"
                  style={{
                    backgroundColor: isActive ? '#dcfce7' : '#fee2e2',
                    color: isActive ? '#15803d' : '#b91c1c',
                    fontSize: '11px',
                  }}
                >
                  {pol.status}
                </span>
              </div>
              <div className="text-xs sm:text-sm text-gray-600">
                Policy No: <strong className="text-gray-900">{pol.policy_no || `#${pol.id}`}</strong>
                {pol.vehicle_registration_no ? ` · Vehicle: ${pol.vehicle_registration_no}` : ''}
                {pol.brand_name ? ` · ${pol.brand_name}` : ''}
                {pol.model_name ? ` ${pol.model_name}` : ''}
              </div>
              <div className="text-xs text-gray-500">
                Validity:{' '}
                {pol.start_date ? new Date(pol.start_date).toLocaleDateString('en-IN') : '—'} to{' '}
                {pol.end_date ? new Date(pol.end_date).toLocaleDateString('en-IN') : '—'}
              </div>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
              <div className="text-lg font-extrabold text-primary">
                ₹{Number(pol.amount || 0).toLocaleString('en-IN')}
              </div>
              <button
                type="button"
                onClick={() => handleDownloadPdf(pol)}
                disabled={downloadingId === pol.id}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border border-gray-300 text-gray-800 hover:border-primary hover:text-primary transition-colors disabled:opacity-50"
                style={{ cursor: 'pointer', backgroundColor: '#ffffff' }}
              >
                {downloadingId === pol.id ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <FileDown className="w-3.5 h-3.5" />
                )}
                <span>{downloadingId === pol.id ? 'Downloading...' : 'Policy PDF'}</span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
