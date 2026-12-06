import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Landmark,
  Lock,
  User,
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Info,
} from 'lucide-react';
import { useAuth, DEMO_CREDENTIALS } from '@/context/AuthContext';

export function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/dashboard';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState({ username: false, password: false });
  const [loading, setLoading] = useState(false);

  const usernameInvalid = touched.username && username.trim() === '';
  const passwordInvalid = touched.password && password === '';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setTouched({ username: true, password: true });

    if (username.trim() === '' || password === '') {
      setError('Both username and password are required.');
      return;
    }

    setLoading(true);
    // small delay for UX feedback
    await new Promise((r) => setTimeout(r, 450));
    const result = signIn(username, password, remember);
    setLoading(false);

    if (!result.ok) {
      setError(result.error ?? 'Unable to sign in.');
      return;
    }
    navigate('/verify', { replace: true, state: { from } });
  };

  const fillTestCredentials = () => {
    setUsername(DEMO_CREDENTIALS.username);
    setPassword(DEMO_CREDENTIALS.password);
    setError(null);
    setTouched({ username: false, password: false });
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-slate-900 px-4 py-10">
      {/* decorative pattern */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 25%, white 1.5px, transparent 1.5px), radial-gradient(circle at 75% 75%, white 1.5px, transparent 1.5px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative w-full max-w-md">
        {/* Brand header */}
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
            <Landmark className="h-7 w-7 text-white" />
          </div>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-white">Truity Credit Union</h1>
          <p className="mt-1 text-sm text-brand-200">Secure online banking sign-in</p>
        </div>

        {/* Login card */}
        <div className="rounded-2xl bg-white p-7 shadow-2xl shadow-black/20 sm:p-8">
          <h2 className="text-lg font-semibold text-slate-900">Welcome back</h2>
          <p className="mt-1 text-sm text-slate-500">Enter your credentials to access your accounts.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {/* Username */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Username or Email</label>
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <User className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, username: true }))}
                  placeholder="Enter your username"
                  autoComplete="username"
                  className={`w-full rounded-lg border bg-white px-10 py-2.5 text-sm outline-none transition focus:ring-2 ${
                    usernameInvalid
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                      : 'border-slate-300 focus:border-brand-500 focus:ring-brand-100'
                  }`}
                />
              </div>
              {usernameInvalid && (
                <p className="mt-1 text-xs text-red-600">Username cannot be empty.</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className={`w-full rounded-lg border bg-white px-10 py-2.5 text-sm outline-none transition focus:ring-2 ${
                    passwordInvalid
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                      : 'border-slate-300 focus:border-brand-500 focus:ring-brand-100'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {passwordInvalid && (
                <p className="mt-1 text-xs text-red-600">Password cannot be empty.</p>
              )}
            </div>

            {/* Remember + forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
                Remember me
              </label>
              <a href="#" className="text-sm font-medium text-brand-700 hover:text-brand-800" onClick={(e) => e.preventDefault()}>
                Forgot password?
              </a>
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-700 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-700/20 transition hover:bg-brand-800 disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
              {loading ? 'Signing in…' : 'Log In'}
            </button>
          </form>

          {/* Test credential hint */}
          <div className="mt-5 rounded-lg border border-brand-100 bg-brand-50/60 p-3">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-700" />
              <div className="text-xs text-slate-600">
                <div className="font-semibold text-slate-700">Test credentials</div>
                <div className="mt-0.5">
                  Username: <span className="font-mono font-medium text-slate-800">{DEMO_CREDENTIALS.username}</span>
                </div>
                <div>
                  Password: <span className="font-mono font-medium text-slate-800">{DEMO_CREDENTIALS.password}</span>
                </div>
                <button
                  type="button"
                  onClick={fillTestCredentials}
                  className="mt-1.5 text-xs font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800"
                >
                  Auto-fill test credentials
                </button>
              </div>
            </div>
          </div>

          <div className="mt-5 text-center text-sm text-slate-600">
            Don't have an account?{' '}
            <Link to="/signup" className="font-semibold text-brand-700 hover:text-brand-800">
              Open an account
            </Link>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-brand-200">
          <ShieldCheck className="h-3.5 w-3.5" />
          256-bit encrypted • NCUA insured
        </div>
      </div>
    </div>
  );
}
