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
