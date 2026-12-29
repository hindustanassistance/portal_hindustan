import React from 'react';
import { Check, CheckCircle2, Eye, EyeOff, Lock, Save, ShieldCheck } from 'lucide-react';
import { endpoints } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function ChangePassword() {
  const { fetchWithAuth, updateToken } = useAuth();
  const [form, setForm] = React.useState({
    current_password: '',
    new_password: '',
    new_password_confirmation: '',
  });
  const [showCurrent, setShowCurrent] = React.useState(false);
  const [showNew, setShowNew] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [message, setMessage] = React.useState(null);
  const [isError, setIsError] = React.useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const hasMinLen = form.new_password.length >= 8;
  const hasLetterAndNum = /^(?=.*[A-Za-z])(?=.*\d).+$/.test(form.new_password);
  const matchesConfirm = form.new_password.length > 0 && form.new_password === form.new_password_confirmation;

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage(null);
    setIsError(false);

    if (!form.current_password || !form.new_password) {
      setMessage('Please fill all password fields.');
      setIsError(true);
      return;
    }
    if (!hasMinLen) {
      setMessage('New password must be at least 8 characters.');
      setIsError(true);
      return;
    }
    if (!hasLetterAndNum) {
      setMessage('New password must contain at least one letter and one number.');
      setIsError(true);
      return;
    }
    if (!matchesConfirm) {
      setMessage('New passwords do not match.');
      setIsError(true);
      return;
    }

    setSaving(true);
    try {
      const res = await fetchWithAuth(endpoints.customerChangePassword(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok || payload?.res !== 'success') {
        throw new Error(payload?.msg || 'Failed to change password.');
      }
      if (payload.token && typeof updateToken === 'function') {
        updateToken(payload.token);
      }
      setMessage('Password updated successfully. Your session has been refreshed.');
      setIsError(false);
      setForm({
        current_password: '',
        new_password: '',
        new_password_confirmation: '',
      });
    } catch (err) {
      setMessage(err?.message || 'Failed to change password.');
      setIsError(true);
    } finally {
      setSaving(false);
    }
  }

  const inputStyle = {
    width: '100%',
    height: '44px',
    paddingLeft: '40px',
    paddingRight: '42px',
    border: '1px solid #cbd5e1',
    borderRadius: '12px',
    fontSize: '14px',
    color: '#0f172a',
    backgroundColor: '#ffffff',
    outline: 'none',
    boxSizing: 'border-box',
  };

  const leftIconStyle = {
    position: 'absolute',
    left: '13px',
    top: '50%',
    transform: 'translateY(-50%)',
    width: '16px',
    height: '16px',
    color: '#94a3b8',
    pointerEvents: 'none',
  };

  const eyeBtnStyle = {
    position: 'absolute',
    right: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'transparent',
    border: 'none',
    color: '#64748b',
    padding: '4px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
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
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-gray-900">Change Password</h2>
            <p className="text-xs text-gray-500">
              Keep your account secure with a strong password. Session token rotates automatically.
            </p>
          </div>
        </div>
      </div>

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:col-span-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
            Current Password <span className="text-destructive">*</span>
          </label>
          <div style={{ position: 'relative' }}>
            <Lock style={leftIconStyle} />
            <input
              name="current_password"
              type={showCurrent ? 'text' : 'password'}
              required
              value={form.current_password}
              onChange={handleChange}
              placeholder="Enter your current password"
              style={inputStyle}
            />
            <button
              type="button"
              onClick={() => setShowCurrent((v) => !v)}
              style={eyeBtnStyle}
              aria-label={showCurrent ? 'Hide current password' : 'Show current password'}
            >
              {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
            New Password <span className="text-destructive">*</span>
          </label>
          <div style={{ position: 'relative' }}>
            <Lock style={leftIconStyle} />
            <input
              name="new_password"
              type={showNew ? 'text' : 'password'}
              required
              minLength={8}
              value={form.new_password}
              onChange={handleChange}
              placeholder="Minimum 8 characters"
              style={inputStyle}
            />
            <button
              type="button"
              onClick={() => setShowNew((v) => !v)}
              style={eyeBtnStyle}
              aria-label={showNew ? 'Hide new password' : 'Show new password'}
            >
              {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
            Confirm New Password <span className="text-destructive">*</span>
          </label>
          <div style={{ position: 'relative' }}>
            <Lock style={leftIconStyle} />
            <input
              name="new_password_confirmation"
              type={showConfirm ? 'text' : 'password'}
              required
              minLength={8}
              value={form.new_password_confirmation}
              onChange={handleChange}
              placeholder="Re-enter new password"
              style={inputStyle}
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              style={eyeBtnStyle}
              aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
            >
              {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Password Rules Checklist */}
      <div
        style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '14px',
          padding: '14px 16px',
        }}
      >
        <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Password Requirements</div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          {[
            { ok: hasMinLen, text: 'At least 8 characters' },
            { ok: hasLetterAndNum, text: 'Letters & numbers (e.g. A-Z, 0-9)' },
            { ok: matchesConfirm, text: 'Matches confirmation' },
          ].map((rule) => (
            <div
              key={rule.text}
              className="flex items-center gap-1.5 font-semibold"
              style={{ color: rule.ok ? '#15803d' : '#64748b' }}
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{rule.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-200">
        <div>
          {message && (
            <div
              className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                isError ? 'text-red-600' : 'text-green-700'
              }`}
            >
              {!isError && <Check className="w-4 h-4" />}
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
          <span>{saving ? 'Updating Password...' : 'Update Password'}</span>
        </button>
      </div>
    </form>
  );
}
