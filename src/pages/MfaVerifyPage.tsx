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
