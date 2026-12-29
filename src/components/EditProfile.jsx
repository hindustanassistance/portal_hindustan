import React from 'react';
import { CheckCircle2, FileText, Mail, MapPin, Phone, Save, Shield, User } from 'lucide-react';
import { endpoints } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function EditProfile() {
  const { fetchWithAuth, setUser } = useAuth();
  const [form, setForm] = React.useState({
    name: '',
    email: '',
    phone: '',
    alternet_phone: '',
    address: '',
    gst: '',
    unique_id: '',
  });
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [message, setMessage] = React.useState(null);
  const [isError, setIsError] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    fetchWithAuth(endpoints.customerProfile())
      .then(async (res) => {
        const payload = await res.json().catch(() => null);
        if (!res.ok || payload?.res !== 'success' || !payload?.data) {
          throw new Error(payload?.msg || 'Failed to load profile.');
        }
        if (active) {
          const d = payload.data;
          setForm({
            name: d.name || '',
            email: d.email || '',
            phone: d.phone || '',
            alternet_phone: d.alternet_phone || '',
            address: d.address || '',
            gst: d.gst || '',
            unique_id: d.unique_id || '',
          });
        }
      })
      .catch((err) => {
        if (active) {
          setIsError(true);
          setMessage(err?.message || 'Unable to load profile.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchWithAuth]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    setIsError(false);

    try {
      const res = await fetchWithAuth(endpoints.customerUpdateProfile(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          alternet_phone: form.alternet_phone,
          address: form.address,
          gst: form.gst,
        }),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok || payload?.res !== 'success') {
        throw new Error(payload?.msg || 'Failed to update profile.');
      }
      if (payload.data) {
        setUser(payload.data);
      }
      setMessage('Profile updated successfully.');
      setIsError(false);
    } catch (err) {
      setMessage(err?.message || 'Failed to update profile.');
      setIsError(true);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="p-6 text-sm text-gray-500">Loading profile...</div>;
  }

  const inputBaseStyle = {
    width: '100%',
    height: '44px',
    paddingLeft: '40px',
    paddingRight: '14px',
    border: '1px solid #cbd5e1',
    borderRadius: '12px',
    fontSize: '14px',
    color: '#0f172a',
    backgroundColor: '#ffffff',
    outline: 'none',
    boxSizing: 'border-box',
  };

  const readOnlyStyle = {
    ...inputBaseStyle,
    border: '1px solid #e2e8f0',
    backgroundColor: '#f1f5f9',
    color: '#64748b',
    cursor: 'not-allowed',
  };

  const iconStyle = {
    position: 'absolute',
    left: '13px',
    top: '50%',
    transform: 'translateY(-50%)',
    width: '16px',
    height: '16px',
    color: '#94a3b8',
    pointerEvents: 'none',
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              backgroundColor: '#eff6ff',
              color: '#044b90',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <User className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-gray-900">Edit Customer Profile</h2>
            <p className="text-xs text-gray-500">
              Update your contact details, GST, and service address for faster RSA dispatch.
            </p>
          </div>
        </div>
        {form.unique_id && (
          <span
            className="text-xs font-bold px-3 py-1 rounded-full"
            style={{ backgroundColor: '#eff6ff', color: '#044b90', border: '1px solid #bfdbfe' }}
          >
            ID: {form.unique_id}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
            Full Name <span className="text-destructive">*</span>
          </label>
          <div style={{ position: 'relative' }}>
            <User style={iconStyle} />
            <input
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Enter full name"
              style={inputBaseStyle}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
            Customer ID
          </label>
          <div style={{ position: 'relative' }}>
            <Shield style={iconStyle} />
            <input type="text" readOnly value={form.unique_id || '—'} style={readOnlyStyle} />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
            Email Address
          </label>
          <div style={{ position: 'relative' }}>
            <Mail style={iconStyle} />
            <input type="email" readOnly value={form.email} style={readOnlyStyle} />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
            Mobile Number
          </label>
          <div style={{ position: 'relative' }}>
            <Phone style={iconStyle} />
            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="10-digit mobile number"
              style={inputBaseStyle}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
            Alternate Mobile
          </label>
          <div style={{ position: 'relative' }}>
            <Phone style={iconStyle} />
            <input
              name="alternet_phone"
              type="tel"
              value={form.alternet_phone}
              onChange={handleChange}
              placeholder="Optional alternate contact"
              style={inputBaseStyle}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
            GST Number (Optional)
          </label>
          <div style={{ position: 'relative' }}>
            <FileText style={iconStyle} />
            <input
              name="gst"
              type="text"
              value={form.gst}
              onChange={handleChange}
              placeholder="22AAAAA0000A1Z5"
              style={inputBaseStyle}
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
          Service / Billing Address
        </label>
        <div style={{ position: 'relative' }}>
          <MapPin
            style={{
              position: 'absolute',
              left: '13px',
              top: '14px',
              width: '16px',
              height: '16px',
              color: '#94a3b8',
              pointerEvents: 'none',
            }}
          />
          <textarea
            name="address"
            rows={3}
            value={form.address}
            onChange={handleChange}
            placeholder="Enter complete address with city and pincode"
            style={{
              width: '100%',
              paddingLeft: '40px',
              paddingRight: '14px',
              paddingTop: '11px',
              paddingBottom: '11px',
              border: '1px solid #cbd5e1',
              borderRadius: '12px',
              fontSize: '14px',
              color: '#0f172a',
              backgroundColor: '#ffffff',
              outline: 'none',
              boxSizing: 'border-box',
              resize: 'vertical',
            }}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-200">
        <div>
          {message && (
            <div
              className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                isError ? 'text-red-600' : 'text-green-700'
              }`}
            >
              {!isError && <CheckCircle2 className="w-4 h-4" />}
              <span>{message}</span>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white shadow-md transition-all disabled:opacity-50"
          style={{ background: 'linear-gradient(135deg, #044b90 0%, #1e3a8a 100%)' }}
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving Changes...' : 'Save Changes'}</span>
        </button>
      </div>
    </form>
  );
}
