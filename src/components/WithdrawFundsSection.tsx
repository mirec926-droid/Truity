import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowDownToLine,
  Landmark,
  AtSign,
  CreditCard,
  Bitcoin,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Wallet,
} from 'lucide-react';
import { formatDollars } from '@/lib/mockData';
import {
  WITHDRAWAL_METHODS,
  getMethod,
  computeFee,
  fieldsForMethod,
  maskDestination,
  dollarsToCents,
  formatCents,
  type WithdrawalMethodKey,
  type WithdrawalRecord,
  saveWithdrawal,
  loadWithdrawals,
} from '@/lib/withdrawals';

interface WithdrawFundsSectionProps {
  availableBalance: number;
  onWithdrawComplete: (record: WithdrawalRecord) => void;
}

const METHOD_ICON: Record<WithdrawalMethodKey, typeof Landmark> = {
  bank_transfer: Landmark,
  paypal: AtSign,
  stripe: CreditCard,
  crypto: Bitcoin,
  direct_deposit: Landmark,
  wire: ArrowDownToLine,
};

const DASHBOARD_METHODS: WithdrawalMethodKey[] = [
  'bank_transfer',
  'paypal',
  'stripe',
  'crypto',
];

export function WithdrawFundsSection({ availableBalance, onWithdrawComplete }: WithdrawFundsSectionProps) {
  const [selected, setSelected] = useState<WithdrawalMethodKey | null>(null);
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const [amount, setAmount] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [history, setHistory] = useState<WithdrawalRecord[]>(() => loadWithdrawals());

  const availableCents = dollarsToCents(availableBalance);
  const selectedMethod = selected ? getMethod(selected) : null;
  const fields = useMemo(() => (selected ? fieldsForMethod(selected) : []), [selected]);

  const amountCents = useMemo(() => {
    const d = parseFloat(amount);
    if (isNaN(d) || d <= 0) return 0;
    return dollarsToCents(d);
  }, [amount]);

  const feeCents = useMemo(() => {
    if (!selectedMethod || amountCents <= 0) return 0;
    return computeFee(selectedMethod, amountCents);
  }, [selectedMethod, amountCents]);

  const netCents = Math.max(0, amountCents - feeCents);

  const resetForm = () => {
    setFieldValues({});
    setAmount('');
    setError(null);
    setSelected(null);
  };

  const handleSelect = (key: WithdrawalMethodKey) => {
    setSelected((prev) => (prev === key ? null : key));
    setFieldValues({});
    setError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!selected || !selectedMethod) {
      setError('Select a withdrawal method to continue.');
      return;
    }

    // Validate fields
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
    if (amountCents < selectedMethod.minCents) {
      setError(`Minimum withdrawal for ${selectedMethod.label} is ${formatCents(selectedMethod.minCents)}.`);
      return;
    }
    if (amountCents > selectedMethod.maxCents) {
      setError(`Maximum withdrawal for ${selectedMethod.label} is ${formatCents(selectedMethod.maxCents)}.`);
      return;
    }
    if (amountCents > availableCents) {
      setError(`Insufficient balance. Your available balance is ${formatDollars(availableBalance)}.`);
      return;
    }

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));

    const primaryField = fields[0];
    const destination = maskDestination(fieldValues[primaryField.name] ?? '', selected);

    const record: WithdrawalRecord = {
      id: `wd-${Date.now()}`,
      methodKey: selected,
      methodLabel: selectedMethod.label,
      amountCents,
      feeCents,
      netCents,
      destination,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };

    const updated = saveWithdrawal(record);
    setHistory(updated);
    onWithdrawComplete(record);
    setSubmitting(false);
    resetForm();
  };

  return (
    <section className="mb-8">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Withdraw Funds</h2>
          <p className="text-xs text-slate-400">Choose a method, enter your details, and confirm.</p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 shadow-sm">
          <Wallet className="h-4 w-4 text-brand-700" />
          <span className="text-xs text-slate-500">Available</span>
          <span className="text-sm font-bold text-slate-900">{formatDollars(availableBalance)}</span>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        {/* Method card buttons */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DASHBOARD_METHODS.map((key) => {
            const method = getMethod(key);
            const Icon = METHOD_ICON[key];
            const active = selected === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleSelect(key)}
                className={`group flex flex-col items-start gap-3 rounded-xl border p-4 text-left transition ${
                  active
                    ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-200'
                    : 'border-slate-200 bg-white hover:border-brand-300 hover:bg-slate-50'
                } focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400`}
                aria-pressed={active}
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                    active ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 group-hover:bg-brand-100 group-hover:text-brand-700'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{method.label}</div>
                  <div className="mt-0.5 text-xs leading-snug text-slate-500">{method.description}</div>
                </div>
                <div className="mt-1 flex items-center gap-2 text-[10px] font-medium">
                  <span className={`rounded-full px-2 py-0.5 ${active ? 'bg-brand-100 text-brand-700' : 'bg-slate-100 text-slate-500'}`}>
                    {method.feePercent}% + {formatCents(method.flatFeeCents)} fee
                  </span>
                  <span className="text-slate-400">{method.processingTime}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Expandable form */}
        {selected && selectedMethod && (
          <form
            onSubmit={handleSubmit}
            className="mt-5 animate-[fade-slide_0.25s_ease-out] space-y-4 border-t border-slate-100 pt-5"
          >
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

            <div className="grid gap-4 sm:grid-cols-2">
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
                <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                  <span>Available: <span className="font-medium text-slate-700">{formatDollars(availableBalance)}</span></span>
                  <span>Min {formatCents(selectedMethod.minCents)}</span>
                </div>
              </div>

              {/* Fee breakdown */}
              <div className="rounded-lg bg-slate-50 p-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Fee summary</div>
                <div className="mt-2 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Amount</span>
                    <span className="font-medium text-slate-800">{formatCents(amountCents)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">
                      Fee ({selectedMethod.feePercent}%{selectedMethod.flatFeeCents > 0 ? ` + ${formatCents(selectedMethod.flatFeeCents)}` : ''})
                    </span>
                    <span className="font-medium text-red-600">-{formatCents(feeCents)}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-1.5">
                    <span className="font-semibold text-slate-700">You receive</span>
                    <span className="font-bold text-emerald-600">{formatCents(netCents)}</span>
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-xs text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800 disabled:opacity-60"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowDownToLine className="h-4 w-4" />}
              {submitting ? 'Processing withdrawal…' : 'Confirm Withdrawal'}
            </button>

            <div className="flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
              <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
              <span>
                A withdrawal fee of {selectedMethod.feePercent}%{selectedMethod.flatFeeCents > 0 ? ` plus ${formatCents(selectedMethod.flatFeeCents)}` : ''} applies and will be deducted from the withdrawal amount. Estimated processing time: {selectedMethod.processingTime}.
              </span>
            </div>
          </form>
        )}

        {/* Recent withdrawal history */}
        {history.length > 0 && (
          <div className="mt-6 border-t border-slate-100 pt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Recent withdrawals</h3>
            <ul className="mt-3 divide-y divide-slate-100">
              {history.slice(0, 4).map((w) => (
                <li key={w.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                      <ArrowDownToLine className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-slate-900">{w.methodLabel}</div>
                      <div className="truncate text-xs text-slate-500">{w.destination} · {new Date(w.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                    </div>
                  </div>
                  <div className="flex flex-shrink-0 items-center gap-3">
                    <div className="text-right">
                      <div className="text-sm font-semibold text-slate-900">-{formatCents(w.amountCents)}</div>
                      <div className="text-[10px] text-slate-400">fee {formatCents(w.feeCents)}</div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 ring-1 ring-amber-200">
                      <Clock className="h-3 w-3" /> Pending
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fade-slide { from { opacity: 0; transform: translateY(-6px) } to { opacity: 1; transform: translateY(0) } }
      `}</style>
    </section>
  );
}
