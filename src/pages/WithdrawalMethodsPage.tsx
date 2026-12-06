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
