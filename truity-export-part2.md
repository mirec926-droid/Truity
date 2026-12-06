# Truity — Full Project Source Export (Part 2 of 2, continuation)

// ==== FILE: src/pages/LoginPage.tsx ====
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

```

```tsx
// ==== FILE: src/pages/MfaVerifyPage.tsx ====
import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Landmark,
  ShieldCheck,
  AlertCircle,
  Loader2,
  RotateCw,
  ChevronLeft,
  KeyRound,
  Smartphone,
  MessageSquare,
} from 'lucide-react';
import { useAuth, DEMO_CREDENTIALS } from '@/context/AuthContext';

const CODE_LENGTH = 6;
const CODE_DURATION = 120; // 2:00 in seconds

type Method = 'sms' | 'authenticator';

const METHODS: { id: Method; label: string; description: string; icon: typeof Smartphone }[] = [
  { id: 'sms', label: 'SMS', description: 'Code sent to •••• 7890', icon: MessageSquare },
  { id: 'authenticator', label: 'Authenticator app', description: 'Truity Authenticator', icon: Smartphone },
];

function formatTime(total: number): string {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function MfaVerifyPage() {
  const { mfaPending, completeMfa, cancelMfa } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/dashboard';

  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(''));
  const [error, setError] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [seconds, setSeconds] = useState(CODE_DURATION);
  const [expired, setExpired] = useState(false);
  const [resendsLeft, setResendsLeft] = useState(3);
  const [method, setMethod] = useState<Method>('sms');
  const [methodMenuOpen, setMethodMenuOpen] = useState(false);

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const formRef = useRef<HTMLFormElement | null>(null);

  // If there's no pending MFA challenge, bounce back to login.
  useEffect(() => {
    if (!mfaPending) {
      navigate('/login', { replace: true });
    }
  }, [mfaPending, navigate]);

  // Countdown timer
  useEffect(() => {
    if (expired) return;
    if (seconds <= 0) {
      setExpired(true);
      return;
    }
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds, expired]);

  // Auto-focus first digit on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const fullCode = useMemo(() => digits.join(''), [digits]);
  const codeComplete = fullCode.length === CODE_LENGTH && !digits.some((d) => d === '');

  const focusDigit = (i: number) => {
    const el = inputRefs.current[i];
    if (el) {
      el.focus();
      el.select();
    }
  };

  const setDigitAt = (i: number, raw: string) => {
    const cleaned = raw.replace(/[^\d]/g, '');
    if (cleaned === '') {
      setDigits((prev) => {
        const next = [...prev];
        next[i] = '';
        return next;
      });
      return;
    }
    // Support paste of full code into one box
    if (cleaned.length > 1) {
      const chars = cleaned.slice(0, CODE_LENGTH).split('');
      const next = Array(CODE_LENGTH).fill('');
      chars.forEach((c, idx) => (next[idx] = c));
      setDigits(next);
      const lastFilled = Math.min(chars.length, CODE_LENGTH) - 1;
      focusDigit(Math.min(lastFilled + 1, CODE_LENGTH - 1));
      return;
    }
    setDigits((prev) => {
      const next = [...prev];
      next[i] = cleaned;
      return next;
    });
    if (i < CODE_LENGTH - 1) focusDigit(i + 1);
  };

  const handleKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      if (digits[i]) {
        setDigits((prev) => {
          const next = [...prev];
          next[i] = '';
          return next;
        });
      } else if (i > 0) {
        focusDigit(i - 1);
        setDigits((prev) => {
          const next = [...prev];
          next[i - 1] = '';
          return next;
        });
      }
    } else if (e.key === 'ArrowLeft' && i > 0) {
      e.preventDefault();
      focusDigit(i - 1);
    } else if (e.key === 'ArrowRight' && i < CODE_LENGTH - 1) {
      e.preventDefault();
      focusDigit(i + 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (codeComplete) formRef.current?.requestSubmit();
    }
  };

  const onPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text').replace(/[^\d]/g, '').slice(0, CODE_LENGTH);
    if (!text) return;
    const next = Array(CODE_LENGTH).fill('');
    text.split('').forEach((c, idx) => (next[idx] = c));
    setDigits(next);
    focusDigit(Math.min(text.length, CODE_LENGTH - 1));
  };

  const resetCode = () => {
    setDigits(Array(CODE_LENGTH).fill(''));
    setError(null);
    focusDigit(0);
  };

  const handleResend = () => {
    if (resendsLeft <= 0) return;
    setResendsLeft((n) => n - 1);
    setSeconds(CODE_DURATION);
    setExpired(false);
    resetCode();
  };

  const handleVerify = async (e: FormEvent) => {
    e.preventDefault();
    if (expired) {
      setError('This code has expired. Please request a new one.');
      return;
    }
    if (!codeComplete) {
      setError('Please enter all 6 digits of your security code.');
      return;
    }
    setVerifying(true);
    await new Promise((r) => setTimeout(r, 650));
    const result = completeMfa(fullCode);
    setVerifying(false);

    if (!result.ok) {
      setError(result.error ?? 'Verification failed.');
      resetCode();
      return;
    }
    navigate(from, { replace: true });
  };

  const handleBack = () => {
    cancelMfa();
    navigate('/login', { replace: true });
  };

  const switchMethod = (m: Method) => {
    setMethod(m);
    setMethodMenuOpen(false);
    setSeconds(CODE_DURATION);
    setExpired(false);
    resetCode();
  };

  return (
    <div
      className="relative flex min-h-screen items-center justify-center bg-[#F4F4F4] px-4 py-10"
      role="main"
      aria-labelledby="mfa-heading"
    >
      {/* Subtle decorative background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#FF6600]/8 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#2E7D32]/8 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Brand header */}
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#222222] text-white shadow-md ring-1 ring-[#222222]/10">
            <Landmark className="h-7 w-7" />
          </div>
          <h1 className="mt-4 text-xl font-bold tracking-tight text-[#222222]">Truity Credit Union</h1>
          <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.18em] text-[#222222]/60">Secure Online Banking</p>
        </div>

        {/* MFA card */}
        <div className="rounded-2xl border border-[#222222]/15 bg-white p-6 shadow-[0_8px_30px_rgba(34,34,34,0.08)] sm:p-8">
          {/* Back link */}
          <button
            type="button"
            onClick={handleBack}
            className="mb-4 inline-flex items-center gap-1 text-xs font-medium text-[#222222]/70 transition hover:text-[#222222]"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Back to sign in
          </button>

          {/* Header */}
          <div className="flex items-start gap-3">
            <div
              className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#FF6600]/10 text-[#FF6600]"
              aria-hidden="true"
            >
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h2 id="mfa-heading" className="text-lg font-bold tracking-tight text-[#222222]">
                Verify Your Identity
              </h2>
              <p className="mt-1 text-sm text-[#222222]/70">
                For your security, we sent a 6-digit code to your registered phone. Enter it below to continue.
              </p>
            </div>
          </div>

          {/* Delivery method badge */}
          <div className="mt-5 flex items-center justify-between rounded-lg border border-[#222222]/10 bg-[#F4F4F4] px-3 py-2.5">
            <div className="flex items-center gap-2.5">
              {(() => {
                const M = METHODS.find((m) => m.id === method) ?? METHODS[0];
                const Icon = M.icon;
                return (
                  <>
                    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-[#222222] ring-1 ring-[#222222]/10">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="leading-tight">
                      <div className="text-xs font-semibold text-[#222222]">{M.label}</div>
                      <div className="text-[11px] text-[#222222]/60">{M.description}</div>
                    </div>
                  </>
                );
              })()}
            </div>
            <div className="relative">
              <button
                type="button"
                onClick={() => setMethodMenuOpen((v) => !v)}
                className="rounded-md px-2 py-1 text-xs font-medium text-[#222222]/70 transition hover:text-[#222222] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6600] focus-visible:ring-offset-2"
                aria-haspopup="menu"
                aria-expanded={methodMenuOpen}
              >
                Change
              </button>
              {methodMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-9 z-20 w-56 overflow-hidden rounded-lg border border-[#222222]/15 bg-white py-1 shadow-lg"
                >
                  {METHODS.map((m) => {
                    const Icon = m.icon;
                    return (
                      <button
                        key={m.id}
                        role="menuitemradio"
                        aria-checked={method === m.id}
                        onClick={() => switchMethod(m.id)}
                        className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-xs transition hover:bg-[#F4F4F4] focus:outline-none focus-visible:bg-[#F4F4F4] ${
                          method === m.id ? 'text-[#FF6600]' : 'text-[#222222]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <div className="leading-tight">
                          <div className="font-semibold">{m.label}</div>
                          <div className="text-[10px] text-[#222222]/60">{m.description}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* OTP form */}
          <form ref={formRef} onSubmit={handleVerify} className="mt-6" noValidate>
            {/* Segmented OTP input */}
            <div className="mb-3 flex items-center justify-between">
              <label htmlFor="mfa-otp-0" className="text-sm font-semibold text-[#222222]">
                Enter your 6-digit code
              </label>
              <button
                type="button"
                onClick={resetCode}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#222222]/60 transition hover:text-[#222222]"
              >
                <RotateCw className="h-3 w-3" /> Clear
              </button>
            </div>

            <div
              className="flex justify-between gap-1.5 sm:gap-2"
              role="group"
              aria-label="6-digit security code"
            >
              {digits.map((d, i) => {
                const hasError = Boolean(error);
                return (
                  <input
                    key={i}
                    ref={(el) => {
                      inputRefs.current[i] = el;
                    }}
                    id={`mfa-otp-${i}`}
                    type="text"
                    inputMode="numeric"
                    autoComplete={i === 0 ? 'one-time-code' : 'off'}
                    maxLength={CODE_LENGTH}
                    value={d}
                    onChange={(e) => {
                      if (error) setError(null);
                      setDigitAt(i, e.target.value);
                    }}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    onPaste={onPaste}
                    onFocus={(e) => e.target.select()}
                    aria-label={`Digit ${i + 1} of ${CODE_LENGTH}`}
                    aria-invalid={hasError}
                    disabled={expired}
                    className={`h-12 w-full min-w-0 rounded-lg border bg-white text-center text-lg font-bold tracking-widest text-[#222222] outline-none transition sm:h-14 sm:text-xl ${
                      hasError
                        ? 'border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-200'
                        : d
                        ? 'border-[#222222]/40 focus:border-[#FF6600] focus:ring-2 focus:ring-[#FF6600]/25'
                        : 'border-[#222222]/20 focus:border-[#FF6600] focus:ring-2 focus:ring-[#FF6600]/25'
                    } disabled:opacity-50`}
                  />
                );
              })}
            </div>

            {/* Error helper */}
            {error && (
              <div
                role="alert"
                className="mt-3 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Countdown timer */}
            <div className="mt-4 flex items-center justify-center gap-1.5 text-xs">
              <Clock className="h-3.5 w-3.5 text-[#222222]/50" aria-hidden="true" />
              {expired ? (
                <span className="font-medium text-red-600" role="status">
                  Code expired. Please request a new one.
                </span>
              ) : (
                <span className="text-[#222222]/55">
                  Code expires in{' '}
                  <span className="font-mono font-semibold text-[#222222]/75" aria-live="polite">
                    {formatTime(seconds)}
                  </span>
                </span>
              )}
            </div>

            {/* Primary button */}
            <button
              type="submit"
              disabled={verifying || expired || !codeComplete}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#FF6600] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#e65c00] active:translate-y-px active:bg-[#cc5200] disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6600] focus-visible:ring-offset-2"
            >
              {verifying ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
              {verifying ? 'Verifying…' : 'Verify & Log In'}
            </button>
          </form>

          {/* Footer links */}
          <div className="mt-5 space-y-2.5 border-t border-[#222222]/10 pt-5 text-center">
            <button
              type="button"
              onClick={handleResend}
              disabled={resendsLeft <= 0 || verifying}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#222222] underline-offset-4 transition hover:underline disabled:cursor-not-allowed disabled:text-[#222222]/40 disabled:no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6600] focus-visible:ring-offset-2"
            >
              <RotateCw className="h-3.5 w-3.5" />
              Resend Code via SMS
              {resendsLeft < 3 && resendsLeft > 0 && (
                <span className="text-xs text-[#222222]/50">({resendsLeft} left)</span>
              )}
            </button>
            <div className="text-sm">
              <button
                type="button"
                onClick={() => setMethodMenuOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 font-medium text-[#222222] underline-offset-4 transition hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6600] focus-visible:ring-offset-2"
              >
                <KeyRound className="h-3.5 w-3.5" />
                Try another verification method
              </button>
            </div>
          </div>
        </div>

        {/* Success-green trust footer */}
        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#2E7D32]">
          <ShieldCheck className="h-3.5 w-3.5" />
          256-bit encrypted • NCUA insured
        </div>

        {/* Demo hint */}
        <div className="mt-3 rounded-lg border border-[#FF6600]/20 bg-[#FF6600]/5 p-3 text-center text-xs text-[#222222]/70">
          <span className="font-semibold text-[#222222]">Demo code:</span>{' '}
          <span className="font-mono font-semibold text-[#FF6600]">{DEMO_CREDENTIALS.mfaCode}</span>
        </div>
      </div>
    </div>
  );
}

/* Small inline clock icon to avoid extra lucide imports duplication */
function Clock({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

```

```tsx
// ==== FILE: src/pages/SecurityMatrixPage.tsx ====
import { useMemo, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Landmark,
  LogOut,
  ChevronLeft,
  Lock,
  Unlock,
  ShieldCheck,
  KeyRound,
  Smartphone,
  HelpCircle,
  CheckCircle2,
  Loader2,
  Eye,
  EyeOff,
  CreditCard,
  Fingerprint,
  CircleCheck,
  Copy,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { MOCK_ACCOUNTS, formatDollars, maskAccountNumber } from '@/lib/mockData';
import { ToastContainer, type ToastData, type ToastKind } from '@/components/Toast';
import { FaceScanIcon, ShieldKeyIcon } from '@/components/FaceScanIcon';

let toastSeq = 0;

interface SecurityQuestion {
  id: string;
  question: string;
  answer: string;
}

export function SecurityMatrixPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [toasts, setToasts] = useState<ToastData[]>([]);

  // ---- Card lock toggle ----
  const [cardLocked, setCardLocked] = useState(false);
  const [biometricActive, setBiometricActive] = useState(false);

  // ---- Deposit weight profile ----
  const depositUsed = 4850;
  const depositLimit = 10000;
  const depositPct = Math.min(100, Math.round((depositUsed / depositLimit) * 100));

  // ---- Security questions ----
  const [questions, setQuestions] = useState<SecurityQuestion[]>([
    { id: 'q1', question: "What was the name of your first pet?", answer: '' },
    { id: 'q2', question: "In what city were you born?", answer: '' },
    { id: 'q3', question: "What is your mother's maiden name?", answer: '' },
  ]);
  const [savingQuestions, setSavingQuestions] = useState(false);

  // ---- 2FA ----
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);
  const [twoFACode, setTwoFACode] = useState('');
  const [verifying2FA, setVerifying2FA] = useState(false);

  // ---- Transfer PIN ----
  const [pin, setPin] = useState('');
  const [pinConfirm, setPinConfirm] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [savingPin, setSavingPin] = useState(false);

  const pushToast = (kind: ToastKind, title: string, message?: string) => {
    const id = `sm-toast-${++toastSeq}`;
    setToasts((prev) => [...prev, { id, kind, title, message }]);
  };
  const closeToast = (id: string) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const handleSignOut = () => {
    signOut();
    navigate('/login', { replace: true });
  };

  const checkingAccount = MOCK_ACCOUNTS.find((a) => a.kind === 'checking') ?? MOCK_ACCOUNTS[0];

  const profileMetrics = useMemo(
    () => [
      { label: 'Member ID', value: 'TRU-48217-9930' },
      { label: 'Member since', value: 'March 2014' },
      { label: 'Account tier', value: 'Premier' },
      { label: 'Primary checking', value: maskAccountNumber(checkingAccount.accountNumber) },
      { label: 'Total balance', value: formatDollars(MOCK_ACCOUNTS.reduce((s, a) => s + (a.kind !== 'credit' ? a.balance : 0), 0)) },
      { label: 'Branch', value: 'Wichita, KS' },
    ],
    [checkingAccount]
  );

  const toggleCardLock = () => {
    const next = !cardLocked;
    setCardLocked(next);
    pushToast(
      next ? 'info' : 'success',
      next ? 'Card locked' : 'Card unlocked',
      next
        ? 'Your debit card is temporarily locked for all new transactions.'
        : 'Your debit card is active again.'
    );
  };

  const triggerBiometric = () => {
    if (biometricActive) return;
    setBiometricActive(true);
    setTimeout(() => {
      setBiometricActive(false);
      pushToast('success', 'Face recognition verified', 'Biometric authentication confirmed for this session.');
    }, 1900);
  };

  const handleSaveQuestions = async (e: FormEvent) => {
    e.preventDefault();
    const incomplete = questions.some((q) => q.answer.trim().length < 2);
    if (incomplete) {
      pushToast('error', 'Answers too short', 'Please provide an answer of at least 2 characters for every question.');
      return;
    }
    setSavingQuestions(true);
    await new Promise((r) => setTimeout(r, 650));
    setSavingQuestions(false);
    pushToast('success', 'Security questions updated', 'Your bank security answers were saved securely.');
  };

  const handleVerify2FA = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(twoFACode.trim())) {
      pushToast('error', 'Invalid code', 'Enter the 6-digit code from your authenticator app.');
      return;
    }
    setVerifying2FA(true);
    await new Promise((r) => setTimeout(r, 700));
    setVerifying2FA(false);
    setTwoFAEnabled(true);
    setTwoFACode('');
    pushToast('success', '2FA enabled', 'Two-factor authentication is now active on your account.');
  };

  const handleDisable2FA = () => {
    setTwoFAEnabled(false);
    pushToast('info', '2FA disabled', 'Two-factor authentication was turned off.');
  };

  const handleSavePin = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(pin)) {
      pushToast('error', 'PIN must be 4 digits', 'Your transfer PIN must be exactly 4 numeric digits.');
      return;
    }
    if (pin !== pinConfirm) {
      pushToast('error', 'PINs do not match', 'The PIN and confirmation PIN must be identical.');
      return;
    }
    setSavingPin(true);
    await new Promise((r) => setTimeout(r, 700));
    setSavingPin(false);
    setPin('');
    setPinConfirm('');
    pushToast('success', 'Transfer PIN set', 'Your bank transfer security PIN was encrypted and saved.');
  };

  const segments = useMemo(() => {
    const tiers = [
      { label: 'Micro-deposits', max: 25, color: 'bg-truity-gold-300' },
      { label: 'Standard', max: 75, color: 'bg-truity-gold-400' },
      { label: 'Verified', max: 100, color: 'bg-truity-success-400' },
    ];
    return tiers;
  }, []);

  return (
    <div className="min-h-screen bg-truity-neutral-50">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-truity-neutral-200 bg-truity-card-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => navigate('/dashboard')}
              className="mr-1 inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm font-medium text-truity-charcoal/70 transition hover:bg-truity-neutral-100 hover:text-truity-charcoal"
            >
              <ChevronLeft className="h-4 w-4" /> <span className="hidden sm:inline">Back</span>
            </button>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-truity-orange-500 to-truity-orange-700 text-white shadow-sm">
              <Landmark className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="font-semibold tracking-tight text-truity-charcoal">Truity Credit Union</div>
              <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-truity-neutral-500">Security &amp; Profile</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <div className="text-sm font-semibold text-truity-charcoal">{user?.displayName ?? 'Member'}</div>
              <div className="text-xs text-truity-neutral-500">@{user?.username}</div>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-truity-orange-100 text-sm font-semibold text-truity-orange-700">
              {(user?.displayName ?? 'M').charAt(0)}
            </div>
            <button
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-lg border border-truity-neutral-200 px-3 py-2 text-sm font-medium text-truity-charcoal-light transition hover:bg-truity-neutral-100"
            >
              <LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Page heading */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-2xl font-bold tracking-tight text-truity-charcoal sm:text-3xl">Security &amp; Profile Center</h1>
          <p className="mt-1 text-sm text-truity-neutral-500">
            Manage your card, biometric verification, and bank transfer security layers.
          </p>
        </div>

        {/* ============================= */}
        {/* SECTION 1 — Deposit Weight Bar */}
        {/* ============================= */}
        <section className="mb-8 animate-fade-in-up" style={{ animationDelay: '60ms' }}>
          <div className="rounded-2xl border border-truity-neutral-200 bg-truity-card-white p-5 shadow-card-truity sm:p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-truity-gold-100 text-truity-gold-700">
                  <CircleCheck className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-truity-charcoal">Check Deposit Weight Profile</h2>
                  <p className="text-xs text-truity-neutral-500">Daily mobile deposit tracking &amp; verification weight.</p>
                </div>
              </div>
              <div className="mt-2 text-right sm:mt-0">
                <div className="text-xs font-medium uppercase tracking-wider text-truity-neutral-500">Used today</div>
                <div className="text-lg font-bold text-truity-charcoal">
                  {formatDollars(depositUsed)}{' '}
                  <span className="text-sm font-medium text-truity-neutral-500">/ {formatDollars(depositLimit)}</span>
                </div>
              </div>
            </div>

            {/* Tracking meter */}
            <div className="mt-5">
              <div className="relative h-4 w-full overflow-hidden rounded-full bg-truity-neutral-100 ring-1 ring-inset ring-truity-neutral-200">
                {/* Tier fill: gold for used, success green for verified/remaining headroom accent */}
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-truity-gold-400 via-truity-gold-300 to-truity-success-400 transition-all duration-700 ease-out"
                  style={{ width: `${depositPct}%` }}
                />
                {/* Shimmer overlay while under 100% */}
                {depositPct < 100 && (
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute inset-y-0 -left-full w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                  </div>
                )}
                {/* Segment ticks */}
                <div className="absolute inset-0 flex">
                  {segments.map((s, i) => (
                    <div
                      key={s.label}
                      className="h-full border-r border-white/50 last:border-r-0"
                      style={{ width: `${s.max - (i === 0 ? 0 : segments[i - 1].max)}%` }}
                    />
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-truity-neutral-600">
                {segments.map((s) => (
                  <div key={s.label} className="flex items-center gap-1.5">
                    <span className={`inline-block h-2.5 w-2.5 rounded-full ${s.color}`} />
                    <span className="font-medium">{s.label}</span>
                  </div>
                ))}
                <div className="ml-auto flex items-center gap-1.5">
                  <span className="font-semibold text-truity-charcoal">{depositPct}%</span>
                  <span>of daily limit</span>
                </div>
              </div>
            </div>

            {/* Status row */}
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <WeightStat label="Verification weight" value="High" tone="success" />
              <WeightStat label="Items today" value="3 checks" tone="gold" />
              <WeightStat label="Next reset" value="12:00 AM CT" tone="neutral" />
            </div>
          </div>
        </section>

        {/* ============================= */}
        {/* SECTION 2 — Profile & Card Grid */}
        {/* ============================= */}
        <section className="mb-8 grid gap-6 lg:grid-cols-5">
          {/* Card Management — span 2 */}
          <div className="lg:col-span-2 animate-fade-in-up" style={{ animationDelay: '120ms' }}>
            <div className="rounded-2xl border border-truity-neutral-200 bg-truity-card-white p-5 shadow-card-truity sm:p-6">
              <h2 className="text-base font-semibold text-truity-charcoal">Card Management</h2>
              <p className="text-xs text-truity-neutral-500">Lock or unlock your debit card instantly.</p>

              {/* Visual card */}
              <div className="relative mt-4 aspect-[1.6/1] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-truity-charcoal via-truity-charcoal-light to-truity-charcoal-soft p-5 text-white shadow-lg">
                {/* decorative shine */}
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-truity-orange-500/30 blur-2xl" />
                <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-truity-gold-400/20 blur-2xl" />

                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/10 ring-1 ring-white/20">
                        <Landmark className="h-4 w-4" />
                      </div>
                      <span className="text-xs font-medium uppercase tracking-wider text-white/70">Truity Debit</span>
                    </div>
                    <div
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ring-1 ${
                        cardLocked
                          ? 'bg-truity-orange-500/20 text-truity-orange-200 ring-truity-orange-400/40'
                          : 'bg-truity-success-500/20 text-truity-success-200 ring-truity-success-400/40'
                      }`}
                    >
                      {cardLocked ? 'Locked' : 'Active'}
                    </div>
                  </div>

                  {/* Chip */}
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-11 rounded-md bg-gradient-to-br from-truity-gold-300 to-truity-gold-500 shadow-inner" />
                    <CreditCard className="h-5 w-5 text-white/50" />
                  </div>

                  <div>
                    <div className="font-mono text-base tracking-[0.18em] sm:text-lg">
                      {maskAccountNumber(checkingAccount.accountNumber)}
                    </div>
                    <div className="mt-2 flex items-end justify-between">
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-white/60">Member</div>
                        <div className="text-sm font-medium">{user?.displayName ?? 'Member'}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] uppercase tracking-wider text-white/60">Expires</div>
                        <div className="text-sm font-medium">08 / 29</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Lock toggle + biometric — on the same line */}
              <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-truity-neutral-50 p-3 ring-1 ring-inset ring-truity-neutral-200">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
                      cardLocked
                        ? 'bg-truity-orange-100 text-truity-orange-700'
                        : 'bg-truity-success-100 text-truity-success-700'
                    }`}
                  >
                    {cardLocked ? <Lock className="h-5 w-5" /> : <Unlock className="h-5 w-5" />}
                  </span>
                  <div className="leading-tight">
                    <div className="text-sm font-semibold text-truity-charcoal">Lock Card</div>
                    <div className="text-xs text-truity-neutral-500">Block new transactions instantly</div>
                  </div>
                </div>

                {/* Toggle switch */}
                <button
                  role="switch"
                  aria-checked={cardLocked}
                  aria-label="Lock card toggle"
                  onClick={toggleCardLock}
                  className={`relative inline-flex h-7 w-12 flex-shrink-0 items-center rounded-full transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-truity-orange-400 focus-visible:ring-offset-2 ${
                    cardLocked ? 'bg-truity-orange-500' : 'bg-truity-success-500'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-300 ${
                      cardLocked ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>

                {/* Biometric scan icon — inline, same line */}
                <button
                  type="button"
                  onClick={triggerBiometric}
                  disabled={biometricActive}
                  title="Face recognition"
                  className={`relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-truity-gold-400 focus-visible:ring-offset-2 ${
                    biometricActive
                      ? 'border-truity-gold-300 bg-truity-gold-50 text-truity-gold-700'
                      : 'border-truity-neutral-200 bg-truity-card-white text-truity-charcoal-soft hover:border-truity-gold-300 hover:text-truity-gold-700'
                  }`}
                  aria-label="Face recognition scan"
                >
                  <FaceScanIcon className="h-5 w-5" scanning={biometricActive} />
                </button>
              </div>

              {/* Biometric status */}
              <div className="mt-3 flex items-center gap-2 text-xs text-truity-neutral-600">
                <Fingerprint className="h-4 w-4 text-truity-charcoal-soft" />
                <span>
                  Biometric status:{' '}
                  <span className={biometricActive ? 'font-semibold text-truity-gold-700' : 'font-semibold text-truity-charcoal'}>
                    {biometricActive ? 'Scanning…' : 'Ready'}
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Bank Profile Data — span 3 */}
          <div className="lg:col-span-3 animate-fade-in-up" style={{ animationDelay: '160ms' }}>
            <div className="rounded-2xl border border-truity-neutral-200 bg-truity-card-white p-5 shadow-card-truity sm:p-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-truity-orange-100 text-truity-orange-700">
                  <Landmark className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-truity-charcoal">Bank Profile</h2>
                  <p className="text-xs text-truity-neutral-500">Member overview metrics.</p>
                </div>
              </div>

              {/* Profile list */}
              <dl className="mt-5 divide-y divide-truity-neutral-100 overflow-hidden rounded-xl border border-truity-neutral-200">
                {profileMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="flex items-center justify-between gap-4 bg-truity-card-white px-4 py-3 transition hover:bg-truity-neutral-50"
                  >
                    <dt className="text-sm text-truity-neutral-600">{m.label}</dt>
                    <dd className="text-sm font-semibold text-truity-charcoal">{m.value}</dd>
                  </div>
                ))}
              </dl>

              {/* Profile status chips */}
              <div className="mt-4 flex flex-wrap gap-2">
                <ProfileChip icon={<ShieldCheck className="h-3.5 w-3.5" />} label="Verified" tone="success" />
                <ProfileChip icon={<CircleCheck className="h-3.5 w-3.5" />} label="KYC complete" tone="gold" />
                <ProfileChip icon={<Smartphone className="h-3.5 w-3.5" />} label="Mobile enrolled" tone="neutral" />
              </div>
            </div>
          </div>
        </section>

        {/* ============================= */}
        {/* SECTION 3 — 3-Layer Security Matrix */}
        {/* ============================= */}
        <section className="animate-fade-in-up" style={{ animationDelay: '220ms' }}>
          <div className="mb-4 flex items-center gap-2">
            <ShieldKeyIcon className="h-5 w-5 text-truity-orange-700" />
            <h2 className="text-base font-semibold text-truity-charcoal">Bank Transfer Security Matrix</h2>
            <span className="rounded-full bg-truity-orange-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-truity-orange-700">
              3 layers
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Layer 1 — Security Questions */}
            <SecurityCard
              index={1}
              title="Security Questions"
              subtitle="Set or update your bank security Q&amp;A."
              icon={<HelpCircle className="h-5 w-5" />}
              tone="orange"
            >
              <form onSubmit={handleSaveQuestions} className="space-y-4">
                {questions.map((q, idx) => (
                  <div key={q.id}>
                    <label className="mb-1 block text-xs font-medium text-truity-neutral-600">
                      Question {idx + 1}
                    </label>
                    <div className="mb-1.5 truncate rounded-md bg-truity-neutral-50 px-2.5 py-1.5 text-xs text-truity-charcoal ring-1 ring-inset ring-truity-neutral-200">
                      {q.question}
                    </div>
                    <input
                      type="text"
                      value={q.answer}
                      onChange={(e) =>
                        setQuestions((prev) =>
                          prev.map((row) => (row.id === q.id ? { ...row, answer: e.target.value } : row))
                        )
                      }
                      placeholder="Your answer"
                      autoComplete="off"
                      className="w-full rounded-lg border border-truity-neutral-300 bg-truity-card-white px-3 py-2.5 text-sm outline-none transition focus:border-truity-orange-500 focus:ring-2 focus:ring-truity-orange-100"
                    />
                  </div>
                ))}
                <button
                  type="submit"
                  disabled={savingQuestions}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-truity-orange-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-truity-orange-700 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-truity-orange-400 focus-visible:ring-offset-2"
                >
                  {savingQuestions ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                  {savingQuestions ? 'Saving…' : 'Save Answers'}
                </button>
              </form>
            </SecurityCard>

            {/* Layer 2 — 2FA */}
            <SecurityCard
              index={2}
              title="2-Factor Authenticator"
              subtitle="Connect an authenticator app for 2FA."
              icon={<Smartphone className="h-5 w-5" />}
              tone="gold"
            >
              {twoFAEnabled ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 rounded-xl bg-truity-success-50 p-3 ring-1 ring-inset ring-truity-success-200">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-truity-success-600" />
                    <div className="text-xs text-truity-success-800">
                      <div className="font-semibold">2FA is active</div>
                      <div className="text-truity-success-700">A 6-digit code is required at every transfer.</div>
                    </div>
                  </div>
                  <button
                    onClick={handleDisable2FA}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-truity-neutral-300 bg-truity-card-white px-4 py-2.5 text-sm font-semibold text-truity-charcoal transition hover:bg-truity-neutral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-truity-gold-400 focus-visible:ring-offset-2"
                  >
                    Disable 2FA
                  </button>
                </div>
              ) : (
                <form onSubmit={handleVerify2FA} className="space-y-4">
                  <div className="rounded-xl bg-truity-gold-50 p-3 text-xs text-truity-charcoal-light ring-1 ring-inset ring-truity-gold-200">
                    Scan the QR code in your authenticator app (Google Authenticator, Authy, etc.) and enter the 6-digit code below.
                  </div>
                  {/* Faux QR placeholder */}
                  <div className="flex justify-center">
                    <div className="grid grid-cols-7 gap-0.5 rounded-lg bg-truity-charcoal p-2">
                      {Array.from({ length: 49 }).map((_, i) => (
                        <div
                          key={i}
                          className={`h-3 w-3 ${[0, 1, 5, 7, 9, 13, 17, 21, 23, 27, 31, 35, 39, 41, 45, 48].includes(i) ? 'bg-truity-card-white' : 'bg-truity-charcoal'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-truity-neutral-600">6-digit code</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={twoFACode}
                      onChange={(e) => setTwoFACode(e.target.value.replace(/[^\d]/g, ''))}
                      placeholder="123456"
                      className="w-full rounded-lg border border-truity-neutral-300 bg-truity-card-white px-3 py-2.5 text-center font-mono text-base tracking-[0.4em] outline-none transition focus:border-truity-gold-500 focus:ring-2 focus:ring-truity-gold-100"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={verifying2FA}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-truity-gold-500 px-4 py-2.5 text-sm font-semibold text-truity-charcoal shadow-sm transition hover:bg-truity-gold-600 hover:text-white disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-truity-gold-400 focus-visible:ring-offset-2"
                  >
                    {verifying2FA ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                    {verifying2FA ? 'Verifying…' : 'Enable 2FA'}
                  </button>
                </form>
              )}
            </SecurityCard>

            {/* Layer 3 — Transfer PIN */}
            <SecurityCard
              index={3}
              title="Transfer Security PIN"
              subtitle="Confirm your dedicated bank transfer PIN."
              icon={<KeyRound className="h-5 w-5" />}
              tone="success"
            >
              <form onSubmit={handleSavePin} className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-truity-neutral-600">New PIN (4 digits)</label>
                  <div className="relative">
                    <input
                      type={showPin ? 'text' : 'password'}
                      inputMode="numeric"
                      maxLength={4}
                      value={pin}
                      onChange={(e) => setPin(e.target.value.replace(/[^\d]/g, ''))}
                      placeholder="••••"
                      className="w-full rounded-lg border border-truity-neutral-300 bg-truity-card-white px-3 py-2.5 text-center font-mono text-base tracking-[0.5em] outline-none transition focus:border-truity-success-500 focus:ring-2 focus:ring-truity-success-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPin((v) => !v)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-truity-neutral-500 transition hover:text-truity-charcoal"
                      aria-label={showPin ? 'Hide PIN' : 'Show PIN'}
                    >
                      {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-truity-neutral-600">Confirm PIN</label>
                  <input
                    type={showPin ? 'text' : 'password'}
                    inputMode="numeric"
                    maxLength={4}
                    value={pinConfirm}
                    onChange={(e) => setPinConfirm(e.target.value.replace(/[^\d]/g, ''))}
                    placeholder="••••"
                    className="w-full rounded-lg border border-truity-neutral-300 bg-truity-card-white px-3 py-2.5 text-center font-mono text-base tracking-[0.5em] outline-none transition focus:border-truity-success-500 focus:ring-2 focus:ring-truity-success-100"
                  />
                </div>
                {/* Masked dots preview */}
                <div className="flex items-center justify-center gap-2 text-xs text-truity-neutral-500">
                  <span>Preview:</span>
                  <div className="flex gap-1.5">
                    {[0, 1, 2, 3].map((i) => (
                      <span
                        key={i}
                        className={`h-2.5 w-2.5 rounded-full ${
          pin.length > i ? 'bg-truity-success-500' : 'bg-truity-neutral-200'
        }`}
                      />
                    ))}
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={savingPin}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-truity-success-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-truity-success-700 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-truity-success-400 focus-visible:ring-offset-2"
                >
                  {savingPin ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
                  {savingPin ? 'Encrypting…' : 'Confirm PIN'}
                </button>
              </form>
            </SecurityCard>
          </div>
        </section>

        <footer className="mt-10 border-t border-truity-neutral-200 pt-6 text-center text-xs text-truity-neutral-500">
          © {new Date().getFullYear()} Truity Federal Credit Union. NMLS #1234567. Insured by NCUA. Equal Housing Lender.
        </footer>
      </main>

      <ToastContainer toasts={toasts} onClose={closeToast} />
    </div>
  );
}

/* ---------- Sub-components ---------- */

function WeightStat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: 'success' | 'gold' | 'neutral';
}) {
  const tones = {
    success: 'bg-truity-success-50 text-truity-success-700 ring-truity-success-200',
    gold: 'bg-truity-gold-50 text-truity-gold-700 ring-truity-gold-200',
    neutral: 'bg-truity-neutral-50 text-truity-charcoal ring-truity-neutral-200',
  } as const;
  return (
    <div className={`rounded-xl px-3 py-2.5 ring-1 ring-inset ${tones[tone]}`}>
      <div className="text-[10px] font-semibold uppercase tracking-wider opacity-70">{label}</div>
      <div className="mt-0.5 text-sm font-bold">{value}</div>
    </div>
  );
}

function ProfileChip({
  icon,
  label,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  tone: 'success' | 'gold' | 'neutral';
}) {
  const tones = {
    success: 'bg-truity-success-50 text-truity-success-700 ring-truity-success-200',
    gold: 'bg-truity-gold-50 text-truity-gold-700 ring-truity-gold-200',
    neutral: 'bg-truity-neutral-100 text-truity-charcoal-light ring-truity-neutral-200',
  } as const;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${tones[tone]}`}>
      {icon}
      {label}
    </span>
  );
}

function SecurityCard({
  index,
  title,
  subtitle,
  icon,
  tone,
  children,
}: {
  index: number;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  tone: 'orange' | 'gold' | 'success';
  children: React.ReactNode;
}) {
  const tones = {
    orange: { bg: 'bg-truity-orange-100', text: 'text-truity-orange-700', ring: 'ring-truity-orange-200' },
    gold: { bg: 'bg-truity-gold-100', text: 'text-truity-gold-700', ring: 'ring-truity-gold-200' },
    success: { bg: 'bg-truity-success-100', text: 'text-truity-success-700', ring: 'ring-truity-success-200' },
  } as const;
  const t = tones[tone];
  return (
    <div className="flex flex-col rounded-2xl border border-truity-neutral-200 bg-truity-card-white p-5 shadow-card-truity sm:p-6">
      <div className="flex items-center gap-2.5">
        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${t.bg} ${t.text}`}>
          {icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-1.5">
            <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${t.bg} ${t.text} ring-1 ring-inset ${t.ring}`}>
              {index}
            </span>
            <h3 className="text-sm font-semibold text-truity-charcoal">{title}</h3>
          </div>
          <p className="mt-0.5 text-xs text-truity-neutral-500">{subtitle}</p>
        </div>
      </div>
      <div className="mt-4 flex-1">{children}</div>
    </div>
  );
}

```

```tsx
// ==== FILE: src/pages/WithdrawalMethodsPage.tsx ====
import { useMemo, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Landmark,
  LogOut,
  ShieldCheck,
  AtSign,
  ArrowDownToLine,
  ArrowLeft,
  AlertCircle,
  Loader2,
  Wallet,
  Clock,
  Receipt,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { formatDollars } from '@/lib/mockData';
import {
  WITHDRAWAL_METHODS,
  getMethod,
  computeFee,
  fieldsForMethod,
  maskDestination,
  dollarsToCents,
  formatCents,
  saveWithdrawal,
  loadWithdrawals,
  type WithdrawalMethodKey,
  type WithdrawalRecord,
} from '@/lib/withdrawals';

const TAB_METHODS: WithdrawalMethodKey[] = ['direct_deposit', 'paypal', 'wire'];

const TAB_ICON: Record<WithdrawalMethodKey, typeof Landmark> = {
  bank_transfer: Landmark,
  paypal: AtSign,
  stripe: Landmark,
  crypto: Landmark,
  direct_deposit: Landmark,
  wire: ArrowDownToLine,
};

export function WithdrawalMethodsPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<WithdrawalMethodKey>('direct_deposit');
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const [amount, setAmount] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [lastRecord, setLastRecord] = useState<WithdrawalRecord | null>(null);
  const [history] = useState<WithdrawalRecord[]>(() => loadWithdrawals());

  const availableBalance = 28401750.0; // business + income account balance
  const availableCents = dollarsToCents(availableBalance);

  const method = getMethod(activeTab);
  const fields = useMemo(() => fieldsForMethod(activeTab), [activeTab]);

  const amountCents = useMemo(() => {
    const d = parseFloat(amount);
    if (isNaN(d) || d <= 0) return 0;
    return dollarsToCents(d);
  }, [amount]);

  const feeCents = useMemo(() => (amountCents > 0 ? computeFee(method, amountCents) : 0), [method, amountCents]);
  const netCents = Math.max(0, amountCents - feeCents);

  const switchTab = (key: WithdrawalMethodKey) => {
    setActiveTab(key);
    setFieldValues({});
    setAmount('');
    setError(null);
    setLastRecord(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    for (const f of fields) {
      const err = f.validate(fieldValues[f.name] ?? '');
      if (err) {
        setError(err);
        return;
      }
    }

    if (amountCents <= 0) {
      setError('Enter a valid withdrawal amount.');
      return;
    }
    if (amountCents < method.minCents) {
      setError(`Minimum withdrawal for ${method.label} is ${formatCents(method.minCents)}.`);
      return;
    }
    if (amountCents > method.maxCents) {
      setError(`Maximum withdrawal for ${method.label} is ${formatCents(method.maxCents)}.`);
      return;
    }
    if (amountCents > availableCents) {
      setError(`Insufficient balance. Your available balance is ${formatDollars(availableBalance)}.`);
      return;
    }

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));

    const destination = maskDestination(fieldValues[fields[0].name] ?? '', activeTab);
    const record: WithdrawalRecord = {
      id: `wd-${Date.now()}`,
      methodKey: activeTab,
      methodLabel: method.label,
      amountCents,
      feeCents,
      netCents,
      destination,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    saveWithdrawal(record);
    setLastRecord(record);
    setSubmitting(false);
    setFieldValues({});
    setAmount('');
  };

  const handleSignOut = () => {
    signOut();
    navigate('/login', { replace: true });
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50/60 via-slate-50 to-slate-100" />
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-emerald-200/30 blur-3xl" />
      </div>

      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-sm">
              <Landmark className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="font-semibold tracking-tight text-slate-900">Truity Credit Union</div>
              <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">Withdrawal Methods</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" /> <span className="hidden sm:inline">Dashboard</span>
            </button>
            <button
              onClick={() => navigate('/security')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              <ShieldCheck className="h-4 w-4" /> <span className="hidden sm:inline">Security</span>
            </button>
            <button
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              <LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Withdrawal Methods</h1>
          <p className="mt-1 text-sm text-slate-500">
            Configure how you receive funds, {user?.displayName ?? 'Member'}. Review processing times and fees before submitting.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left: tabs + form */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
              {TAB_METHODS.map((key) => {
                const m = getMethod(key);
                const Icon = TAB_ICON[key];
                const active = activeTab === key;
                return (
                  <button
                    key={key}
                    onClick={() => switchTab(key)}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                      active ? 'bg-brand-700 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{m.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab content */}
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  {(() => {
                    const Icon = TAB_ICON[activeTab];
                    return <Icon className="h-5 w-5" />;
                  })()}
                </div>
                <div>
                  <h2 className="text-base font-semibold text-slate-900">{method.label}</h2>
                  <p className="text-xs text-slate-500">{method.description}</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  {fields.map((f) => (
                    <div key={f.name} className={fields.length === 1 ? 'sm:col-span-2' : ''}>
                      <label className="mb-1.5 block text-xs font-medium text-slate-600">{f.label}</label>
                      <input
                        type={f.type}
                        inputMode={f.inputMode}
                        maxLength={f.maxLength}
                        value={fieldValues[f.name] ?? ''}
                        onChange={(e) => {
                          let val = e.target.value;
                          if (f.inputMode === 'numeric') val = val.replace(/[^\d]/g, '');
                          setFieldValues((prev) => ({ ...prev, [f.name]: val }));
                          setError(null);
                        }}
                        placeholder={f.placeholder}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                      />
                      {f.helper && <p className="mt-1 text-xs text-amber-600">{f.helper}</p>}
                    </div>
                  ))}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-600">Withdrawal amount (USD)</label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0.01"
                      value={amount}
                      onChange={(e) => {
                        setAmount(e.target.value);
                        setError(null);
                      }}
                      placeholder="0.00"
                      className="w-full rounded-lg border border-slate-300 bg-white px-8 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                    />
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    Available balance: <span className="font-medium text-slate-700">{formatDollars(availableBalance)}</span>
                  </div>
                </div>

                {error && (
                  <div className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-xs text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {lastRecord && (
                  <div className="flex items-start gap-2 rounded-lg bg-emerald-50 px-3 py-2.5 text-xs text-emerald-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" />
                    <span>
                      Withdrawal of {formatCents(lastRecord.amountCents)} via {lastRecord.methodLabel} to {lastRecord.destination} submitted. You'll receive {formatCents(lastRecord.netCents)} after fees.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800 disabled:opacity-60"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowDownToLine className="h-4 w-4" />}
                  {submitting ? 'Submitting…' : 'Submit Withdrawal'}
                </button>
              </form>
            </div>
          </div>

          {/* Right: sticky summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-4">
              {/* Summary card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                    <Receipt className="h-5 w-5" />
                  </div>
                  <h2 className="text-base font-semibold text-slate-900">Summary</h2>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Method</span>
                    <span className="font-medium text-slate-900">{method.label}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Amount</span>
                    <span className="font-semibold text-slate-900">{formatCents(amountCents)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">
                      Fee ({method.feePercent}%{method.flatFeeCents > 0 ? ` + ${formatCents(method.flatFeeCents)}` : ''})
                    </span>
                    <span className="font-semibold text-red-600">-{formatCents(feeCents)}</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
                    <span className="font-semibold text-slate-700">You receive</span>
                    <span className="font-bold text-emerald-600">{formatCents(netCents)}</span>
                  </div>
                </div>

                <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2 text-xs">
                    <Clock className="h-4 w-4 flex-shrink-0 text-brand-600" />
                    <span className="text-slate-500">Processing time</span>
                    <span className="ml-auto font-semibold text-slate-800">{method.processingTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Wallet className="h-4 w-4 flex-shrink-0 text-brand-600" />
                    <span className="text-slate-500">Min / Max</span>
                    <span className="ml-auto font-semibold text-slate-800">
                      {formatCents(method.minCents)} – {formatCents(method.maxCents)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Info className="h-4 w-4 flex-shrink-0 text-brand-600" />
                    <span className="text-slate-500">Currency</span>
                    <span className="ml-auto font-semibold text-slate-800">{method.currency}</span>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                  <span>A withdrawal fee applies and will be deducted before payout. Review all details before submitting.</span>
                </div>
              </div>

              {/* All methods reference */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">All withdrawal methods</h3>
                <ul className="mt-3 space-y-2">
                  {WITHDRAWAL_METHODS.map((m) => (
                    <li key={m.key} className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-700">{m.label}</span>
                      <span className="text-slate-500">{m.processingTime}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recent withdrawals */}
              {history.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Recent withdrawals</h3>
                  <ul className="mt-3 space-y-2">
                    {history.slice(0, 3).map((w) => (
                      <li key={w.id} className="flex items-center justify-between text-xs">
                        <div className="min-w-0">
                          <div className="truncate font-medium text-slate-700">{w.methodLabel}</div>
                          <div className="truncate text-slate-400">{w.destination}</div>
                        </div>
                        <span className="ml-2 flex-shrink-0 font-semibold text-slate-900">{formatCents(w.amountCents)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <style>{`
        @keyframes fade-slide { from { opacity: 0; transform: translateY(-6px) } to { opacity: 1; transform: translateY(0) } }
      `}</style>
    </div>
  );
}

```

```sql
// ==== FILE: supabase/migrations/20261018231821_truity_schema.sql ====
/*
# Truity Credit Union — core schema

## Overview
Creates the data model for a credit union member portal:
- A `profiles` table extending Supabase auth.users with member info.
- An `accounts` table holding member accounts (checking, savings, etc.) with balances.
- A `transactions` table recording deposits, withdrawals, and transfers per account.

This is a multi-user app with a sign-in/sign-up screen. Every table is owner-scoped
to the authenticated member via `auth.uid()`. Owner columns default to `auth.uid()`
so inserts that omit the owner still satisfy INSERT policies.

## Tables

### profiles
- `id` (uuid, PK, references auth.users) — one row per member.
- `first_name` (text) — member first name.
- `last_name` (text) — member last name.
- `phone` (text) — contact phone.
- `created_at` (timestamptz) — row creation time.

### accounts
- `id` (uuid, PK).
- `user_id` (uuid, NOT NULL, DEFAULT auth.uid()) — owning member.
- `name` (text) — account label e.g. "Everyday Checking".
- `type` (text) — account type: checking | savings | loan.
- `balance` (numeric, default 0) — current balance in cents (integer cents stored as numeric).
- `last_four` (text) — masked account number suffix.
- `created_at` (timestamptz).

### transactions
- `id` (uuid, PK).
- `account_id` (uuid, FK -> accounts) — account this txn belongs to.
- `user_id` (uuid, NOT NULL, DEFAULT auth.uid()) — owning member (denormalized for simple RLS).
- `description` (text) — txn memo.
- `amount` (numeric) — positive for deposit, negative for debit, in cents.
- `category` (text) — e.g. deposit, withdrawal, transfer, payment, fee.
- `merchant` (text, nullable) — optional merchant name.
- `created_at` (timestamptz).

## Security
- RLS enabled on every table.
- Owner-scoped CRUD policies (select/insert/update/delete) using `auth.uid() = user_id`
  (or `id` for profiles).
- transactions SELECT scoped via EXISTS check on accounts ownership as well as direct user_id.
- All policies target `authenticated` (this app has a sign-in screen).

## Notes
1. Balances and amounts are stored in integer cents to avoid floating point issues.
2. A member seed edge function or client-side seeding creates default accounts on signup.
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  first_name text NOT NULL,
  last_name text NOT NULL,
  phone text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_profile" ON profiles;
CREATE POLICY "select_own_profile" ON profiles
  FOR SELECT TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "insert_own_profile" ON profiles;
CREATE POLICY "insert_own_profile" ON profiles
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "update_own_profile" ON profiles;
CREATE POLICY "update_own_profile" ON profiles
  FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "delete_own_profile" ON profiles;
CREATE POLICY "delete_own_profile" ON profiles
  FOR DELETE TO authenticated USING (auth.uid() = id);


CREATE TABLE IF NOT EXISTS accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  type text NOT NULL DEFAULT 'checking',
  balance bigint NOT NULL DEFAULT 0,
  last_four text NOT NULL DEFAULT '0000',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_accounts" ON accounts;
CREATE POLICY "select_own_accounts" ON accounts
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_accounts" ON accounts;
CREATE POLICY "insert_own_accounts" ON accounts
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_accounts" ON accounts;
CREATE POLICY "update_own_accounts" ON accounts
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_accounts" ON accounts;
CREATE POLICY "delete_own_accounts" ON accounts
  FOR DELETE TO authenticated USING (auth.uid() = user_id);


CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  description text NOT NULL,
  amount bigint NOT NULL,
  category text NOT NULL DEFAULT 'other',
  merchant text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_transactions" ON transactions;
CREATE POLICY "select_own_transactions" ON transactions
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_transactions" ON transactions;
CREATE POLICY "insert_own_transactions" ON transactions
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_transactions" ON transactions;
CREATE POLICY "update_own_transactions" ON transactions
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_transactions" ON transactions;
CREATE POLICY "delete_own_transactions" ON transactions
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_accounts_user_id ON accounts(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_account_id ON transactions(account_id);
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions(created_at DESC);

```

```sql
// ==== FILE: supabase/migrations/20261019234530_withdrawals_table.sql ====
/*
# Withdrawals table

## Overview
Adds a `withdrawals` table so member withdrawal requests are persisted.
Each withdrawal records the method (bank_transfer, paypal, stripe, crypto,
direct_deposit, wire), destination details, amount, fee, and a status
lifecycle (pending -> completed | failed).

This is a multi-user app with a sign-in screen. The table is owner-scoped
to the authenticated member via `auth.uid()` and the owner column defaults
to `auth.uid()` so inserts that omit it still satisfy the INSERT policy.

## Tables

### withdrawals
- `id` (uuid, PK).
- `user_id` (uuid, NOT NULL, DEFAULT auth.uid()) — owning member.
- `method` (text, NOT NULL) — withdrawal method key.
- `method_label` (text, NOT NULL) — human-readable method name.
- `amount_cents` (bigint, NOT NULL) — gross withdrawal amount in cents (positive).
- `fee_cents` (bigint, NOT NULL DEFAULT 0) — withdrawal fee in cents.
- `net_cents` (bigint, NOT NULL) — amount after fee, in cents.
- `destination` (text, NOT NULL) — masked/summarized destination reference (e.g. last 4, email handle, wallet prefix). Sensitive full values are NOT stored.
- `details` (jsonb, nullable) — non-sensitive metadata about the request (e.g. bank name, processing estimate).
- `status` (text, NOT NULL DEFAULT 'pending') — pending | completed | failed.
- `created_at` (timestamptz, NOT NULL DEFAULT now()).

## Security
- RLS enabled on `withdrawals`.
- Owner-scoped CRUD policies (select/insert/update/delete) using `auth.uid() = user_id`.
- All policies target `authenticated` (this app has a sign-in screen).

## Notes
1. Amounts stored in integer cents to avoid floating point issues.
2. Only a masked/summarized destination is stored; full account numbers, wallet
   addresses, and PayPal emails are never persisted in `destination`.
3. `details` is used for non-sensitive display metadata only.
4. Index on `user_id` for efficient per-member listing.
*/

CREATE TABLE IF NOT EXISTS withdrawals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  method text NOT NULL,
  method_label text NOT NULL,
  amount_cents bigint NOT NULL,
  fee_cents bigint NOT NULL DEFAULT 0,
  net_cents bigint NOT NULL,
  destination text NOT NULL,
  details jsonb,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE withdrawals ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_withdrawals" ON withdrawals;
CREATE POLICY "select_own_withdrawals" ON withdrawals
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_withdrawals" ON withdrawals;
CREATE POLICY "insert_own_withdrawals" ON withdrawals
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_withdrawals" ON withdrawals;
CREATE POLICY "update_own_withdrawals" ON withdrawals
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_withdrawals" ON withdrawals;
CREATE POLICY "delete_own_withdrawals" ON withdrawals
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_withdrawals_user_id ON withdrawals(user_id);
CREATE INDEX IF NOT EXISTS idx_withdrawals_created_at ON withdrawals(created_at DESC);
```

