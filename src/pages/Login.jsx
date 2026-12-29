import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Head from '../components/Head';

export default function Login() {
  const [loginInput, setLoginInput] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [remember, setRemember] = React.useState(true);
  const [consent, setConsent] = React.useState(true);
  const [consentError, setConsentError] = React.useState(null);

  const { login, user, ready } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (ready && user) {
      navigate('/my-account', { replace: true });
    }
  }, [ready, user, navigate]);

  async function handleSubmit(e) {
    e.preventDefault();
    setConsentError(null);
    if (!consent) {
      setConsentError('Consent is required to continue.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await login({
        login: loginInput.trim(),
        password,
        remember,
      });
      navigate('/my-account', { replace: true });
    } catch (err) {
      setError(err?.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Head
        title="Customer Login - Hindustan Assistance"
        description="Sign in to your Hindustan Assistance customer dashboard to manage RSA plans and emergency support."
      />
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Brand Panel */}
          <div className="hidden lg:block">
            <div
              className="rounded-3xl p-12 text-white shadow-2xl"
              style={{ background: 'linear-gradient(135deg, #044b90 0%, #0f172a 100%)' }}
            >
              <div className="mb-8">
                <div className="text-3xl font-extrabold mb-2">Hindustan Assistance</div>
                <div className="text-blue-200 text-lg">24/7 Roadside Assistance &amp; Towing Service</div>
              </div>

              <div className="space-y-6 mt-10">
                {[
                  { title: '24/7 Emergency Support', desc: 'Round the clock roadside help anywhere across India' },
                  { title: 'Instant Policy Access', desc: 'View your active RSA policies and download PDF certificates' },
                  { title: 'Pan-India Service Network', desc: 'Verified towing and mechanical partners across highways & cities' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div
                      className="rounded-full p-2.5 mt-0.5 shrink-0"
                      style={{ backgroundColor: 'rgba(255, 255, 255, 0.14)' }}
                    >
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-lg mb-0.5">{item.title}</div>
                      <div className="text-blue-200 text-sm">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-6 border-t border-white/15 flex items-center gap-2 text-blue-200 text-sm">
                <ShieldCheck className="w-5 h-5 text-green-400" />
                <span>Encrypted Customer Portal · Protected by Token Authentication</span>
              </div>
            </div>
          </div>

          {/* Right Login Card */}
          <div className="w-full">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8 lg:p-10">
              <div className="lg:hidden text-center mb-6">
                <div className="text-2xl font-extrabold text-primary mb-1">Hindustan Assistance</div>
                <div className="text-sm text-gray-600">24/7 Roadside Support</div>
              </div>

              <form onSubmit={handleSubmit}>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">Welcome Back!</h2>
                <p className="text-gray-600 text-sm sm:text-base mb-7">
                  Sign in with your Email, Mobile Number, or Customer ID (e.g. CHRA...)
                </p>

                {error && (
                  <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="text-sm font-bold text-red-800">Login Failed</div>
                      <div className="text-sm text-red-700 mt-0.5">{error}</div>
                    </div>
                  </div>
                )}

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email / Mobile / Customer ID
                    </label>
                    <div style={{ position: 'relative' }}>
                      <Mail
                        style={{
                          position: 'absolute',
                          left: '14px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          width: '18px',
                          height: '18px',
                          color: '#94a3b8',
                          pointerEvents: 'none',
                        }}
                      />
                      <input
                        type="text"
                        value={loginInput}
                        onChange={(e) => setLoginInput(e.target.value)}
                        placeholder="Enter email, mobile number, or Customer ID"
                        required
                        style={{
                          width: '100%',
                          height: '46px',
                          paddingLeft: '42px',
                          paddingRight: '14px',
                          border: '1px solid #cbd5e1',
                          borderRadius: '12px',
                          fontSize: '14px',
                          color: '#0f172a',
                          outline: 'none',
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                    <div style={{ position: 'relative' }}>
                      <Lock
                        style={{
                          position: 'absolute',
                          left: '14px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          width: '18px',
                          height: '18px',
                          color: '#94a3b8',
                          pointerEvents: 'none',
                        }}
                      />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                        style={{
                          width: '100%',
                          height: '46px',
                          paddingLeft: '42px',
                          paddingRight: '44px',
                          border: '1px solid #cbd5e1',
                          borderRadius: '12px',
                          fontSize: '14px',
                          color: '#0f172a',
                          outline: 'none',
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        style={{
                          position: 'absolute',
                          right: '12px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          color: '#64748b',
                          background: 'transparent',
                          border: 'none',
                          padding: '4px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                        className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                      />
                      <span className="ml-2 text-sm text-gray-600">Remember me</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => navigate('/forgot-password')}
                      className="text-sm text-primary hover:underline font-semibold"
                    >
                      Forgot Password?
                    </button>
                  </div>

                  <div>
                    <label className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => {
                          setConsent(e.target.checked);
                          if (e.target.checked) setConsentError(null);
                        }}
                        className="mt-0.5 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary shrink-0"
                      />
                      <span>
                        By signing in, you agree to receive policy updates and emergency roadside assistance notifications
                        via SMS, Email, and WhatsApp.
                      </span>
                    </label>
                    {consentError && <p className="text-red-500 text-xs mt-1">{consentError}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !consent}
                    className="w-full py-3.5 rounded-xl font-bold text-white transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    style={{ background: 'linear-gradient(135deg, #044b90 0%, #e61e26 100%)' }}
                  >
                    {loading ? 'Signing in...' : 'Sign In to Dashboard'}
                  </button>
                </div>

                <div className="mt-6 text-center">
                  <span className="text-gray-600 text-sm">Don&apos;t have an account? </span>
                  <button
                    type="button"
                    onClick={() => navigate('/plans')}
                    className="text-primary hover:underline font-bold text-sm"
                  >
                    Explore RSA Plans
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
