import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Landmark,
  LogOut,
  Wallet,
  PiggyBank,
  CreditCard,
  ArrowLeftRight,
  CheckCircle2,
  Clock,
  AlertCircle,
  Loader2,
  Search,
  TrendingUp,
  ShieldCheck,
  Copy,
  Gauge,
  ArrowUpRight,
  ArrowDownRight,
  ArrowDownToLine,
  Building2,
  Star,
  Quote,
  ChevronDown,
  Lock,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import {
  MOCK_ACCOUNTS,
  MOCK_TRANSACTIONS,
  INVESTMENT_HOLDINGS,
  formatDollars,
  formatCompact,
  maskAccountNumber,
  type MockAccount,
  type MockTransaction,
  type TxnStatus,
  type AccountKind,
} from '@/lib/mockData';
import { ToastContainer, type ToastData, type ToastKind } from '@/components/Toast';
import { AccountDrawer } from '@/components/AccountDrawer';
import { WithdrawFundsSection } from '@/components/WithdrawFundsSection';
import { type WithdrawalRecord } from '@/lib/withdrawals';

const KIND_ICON: Record<AccountKind, typeof Wallet> = {
  checking: Wallet,
  savings: PiggyBank,
  credit: CreditCard,
  investment: TrendingUp,
  business: Building2,
};

let toastSeq = 0;

export function DashboardPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const [accounts, setAccounts] = useState<MockAccount[]>(MOCK_ACCOUNTS);
  const [transactions, setTransactions] = useState<MockTransaction[]>(MOCK_TRANSACTIONS);
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const [selectedAccount, setSelectedAccount] = useState<MockAccount | null>(null);

  // Quick Transfer form state
  const [fromId, setFromId] = useState<string>(MOCK_ACCOUNTS[0].id);
  const [toBankName, setToBankName] = useState('');
  const [toAccountNumber, setToAccountNumber] = useState('');
  const [toRoutineNumber, setToRoutineNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [transferError, setTransferError] = useState<string | null>(null);
  const [transferring, setTransferring] = useState(false);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | TxnStatus>('All');

  const pushToast = (kind: ToastKind, title: string, message?: string) => {
    const id = `toast-${++toastSeq}`;
    setToasts((prev) => [...prev, { id, kind, title, message }]);
  };

  const closeToast = (id: string) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const handleWithdrawComplete = (record: WithdrawalRecord) => {
    setAccounts((prev) =>
      prev.map((a) =>
        a.kind !== 'credit'
          ? { ...a, balance: a.balance - (record.amountCents / 100) }
          : a
      )
    );
    pushToast(
      'success',
      'Withdrawal submitted',
      `${formatDollars(record.amountCents / 100)} via ${record.methodLabel} to ${record.destination}. You'll receive ${formatDollars(record.netCents / 100)} after fees.`
    );
  };

  const handleSignOut = () => {
    signOut();
    navigate('/login', { replace: true });
  };

  const fromAccount = accounts.find((a) => a.id === fromId) ?? accounts[0];

  const totalAvailable = useMemo(
    () => accounts.filter((a) => a.kind !== 'credit').reduce((s, a) => s + a.balance, 0),
    [accounts]
  );

  const investmentWeight = useMemo(() => {
    const inv = accounts.find((a) => a.kind === 'investment');
    if (!inv) return 0;
    return (inv.balance / totalAvailable) * 100;
  }, [accounts, totalAvailable]);

  const businessWeight = useMemo(() => {
    const biz = accounts.find((a) => a.kind === 'business');
    if (!biz) return 0;
    return (biz.balance / totalAvailable) * 100;
  }, [accounts, totalAvailable]);

  const filteredTxns = useMemo(() => {
    const q = search.trim().toLowerCase();
    return transactions.filter((t) => {
      if (statusFilter !== 'All' && t.status !== statusFilter) return false;
      if (!q) return true;
      return (
        t.merchant.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.accountLabel.toLowerCase().includes(q)
      );
    });
  }, [transactions, search, statusFilter]);

  const handleTransfer = async (e: FormEvent) => {
    e.preventDefault();
    setTransferError(null);

    if (!toBankName.trim()) {
      setTransferError('Please enter the destination bank name.');
      return;
    }
    if (!toAccountNumber.trim()) {
      setTransferError('Please enter a destination account number.');
      return;
    }
    if (!/^\d{6,12}$/.test(toAccountNumber.trim())) {
      setTransferError('Account number must be 6–12 digits.');
      return;
    }
    if (!toRoutineNumber.trim()) {
      setTransferError('Please enter a routing number.');
      return;
    }
    if (!/^\d{9}$/.test(toRoutineNumber.trim())) {
      setTransferError('Routing number must be exactly 9 digits.');
      return;
    }
    const dollars = parseFloat(amount);
    if (isNaN(dollars) || dollars <= 0) {
      setTransferError('Enter a valid transfer amount.');
      return;
    }

    if (fromAccount.kind === 'credit') {
      setTransferError('Transfers cannot be sent from a credit card. Choose Checking or Savings.');
      return;
    }

    if (dollars > fromAccount.balance) {
      setTransferError(
        `Insufficient funds. Your ${fromAccount.label} available balance is ${formatDollars(fromAccount.balance)}.`
      );
      return;
    }

    setTransferring(true);
    await new Promise((r) => setTimeout(r, 700));

    // Apply transfer
    setAccounts((prev) =>
      prev.map((a) => (a.id === fromAccount.id ? { ...a, balance: a.balance - dollars } : a))
    );

    const newTxn: MockTransaction = {
      id: `t-${Date.now()}`,
      merchant: `Transfer to ${toBankName.trim()} ••••${toAccountNumber.trim().slice(-4)}`,
      date: new Date().toISOString().slice(0, 10),
      amount: -dollars,
      accountLabel: fromAccount.label,
      status: 'Pending',
      category: 'Transfer',
    };
    setTransactions((prev) => [newTxn, ...prev]);

    setTransferring(false);
    setToBankName('');
    setToAccountNumber('');
    setToRoutineNumber('');
    setAmount('');

    pushToast(
      'success',
      'Transfer initiated successfully',
      `${formatDollars(dollars)} from ${fromAccount.label} to ${toBankName.trim()} ••••${toAccountNumber.trim().slice(-4)} (routing ${toRoutineNumber.trim()}) is processing.`
    );
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50">
      {/* Decorative dashboard background */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50/60 via-slate-50 to-slate-100" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, #174edd 1.5px, transparent 1.5px), radial-gradient(circle at 80% 60%, #174edd 1.5px, transparent 1.5px)',
            backgroundSize: '44px 44px',
          }}
        />
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-brand-100/40 blur-3xl" />
      </div>

      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-sm">
              <Landmark className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="font-semibold tracking-tight text-slate-900">Truity Credit Union</div>
              <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">Online Banking</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <div className="text-sm font-semibold text-slate-900">{user?.displayName ?? 'Member'}</div>
              <div className="text-xs text-slate-500">@{user?.username}</div>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700">
              {(user?.displayName ?? 'M').charAt(0)}
            </div>
            <button
              onClick={() => navigate('/withdrawals')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              <ArrowDownToLine className="h-4 w-4" /> <span className="hidden sm:inline">Withdraw</span>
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

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Greeting + total */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Welcome, {user?.displayName ?? 'Member'}.
            </h1>
            <p className="mt-1 text-sm text-slate-500">Here's your account summary for today.</p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 px-5 py-4 text-white shadow-lg shadow-brand-700/20">
            <div className="text-xs font-medium uppercase tracking-wider text-brand-200">Total available balance</div>
            <div className="mt-1 text-2xl font-bold">{formatDollars(totalAvailable)}</div>
          </div>
        </div>

        {/* Account Summary */}
        <section className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Account Summary</h2>
            <span className="text-xs text-slate-400">Tap an account to view details</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {accounts.map((acc) => {
              const Icon = KIND_ICON[acc.kind];
              const isCredit = acc.kind === 'credit';
              const isInvestment = acc.kind === 'investment';
              const isBusiness = acc.kind === 'business';
              return (
                <button
                  key={acc.id}
                  onClick={() => setSelectedAccount(acc)}
                  className="group relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-700/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                >
                  <div className="flex items-start justify-between">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${isCredit ? 'bg-slate-100 text-slate-700' : isInvestment ? 'bg-emerald-50 text-emerald-700' : isBusiness ? 'bg-amber-50 text-amber-700' : 'bg-brand-50 text-brand-700'}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      {acc.kind}
                    </span>
                  </div>
                  <div className="mt-4 text-sm font-medium text-slate-500">{acc.label}</div>
                  {isCredit ? (
                    <>
                      <div className="mt-1 text-2xl font-bold text-slate-900">{formatDollars(acc.limit ?? 0)}</div>
                      <div className="mt-1 text-xs text-slate-500">Credit limit • {formatDollars(0)} used</div>
                    </>
                  ) : (
                    <>
                      <div className="mt-1 text-2xl font-bold text-slate-900">{formatDollars(acc.balance)}</div>
                      <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                        <span>{isInvestment ? 'Portfolio value' : isBusiness ? 'Total balance' : 'Available balance'}</span>
                        {acc.apy != null && (
                          <span className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${isInvestment ? 'bg-emerald-50 text-emerald-700' : 'bg-brand-50 text-brand-700'}`}>
            <TrendingUp className="h-2.5 w-2.5" /> {acc.apy}% APY
                          </span>
                        )}
                      </div>
                    </>
                  )}
                  {isInvestment && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-emerald-500" style={{ width: `${investmentWeight}%` }} />
                      </div>
                      <span className="text-[10px] font-semibold text-emerald-700">{investmentWeight.toFixed(1)}% weight</span>
                    </div>
                  )}
                  {isBusiness && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-amber-500" style={{ width: `${businessWeight}%` }} />
                      </div>
                      <span className="text-[10px] font-semibold text-amber-700">{businessWeight.toFixed(1)}% weight</span>
                    </div>
                  )}
                  <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
                    <span className="font-medium text-slate-600">{maskAccountNumber(acc.accountNumber)}</span>
                    <span className="text-slate-300">|</span>
                    <span>Routing {acc.routineNumber}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Credit Score Dashboard */}
        <section className="mb-8">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">Credit Score Dashboard</h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Score gauge card */}
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-1">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <Gauge className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">Credit Score</h3>
                  <p className="text-xs text-slate-500">Updated Oct 18, 2026</p>
                </div>
              </div>

              <div className="mt-5 flex flex-col items-center">
                {/* Gauge */}
                <div className="relative h-32 w-44">
                  <svg viewBox="0 0 180 130" className="h-full w-full" aria-hidden="true">
                    <defs>
                      <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#dc2626" />
                        <stop offset="40%" stopColor="#f59e0b" />
                        <stop offset="70%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                    </defs>
                    {/* Track */}
                    <path
                      d="M20 110 A 70 70 0 0 1 160 110"
                      fill="none"
                      stroke="#e2e8f0"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    {/* Filled arc (825/850 range -> ~95% of arc) */}
                    <path
                      d="M20 110 A 70 70 0 0 1 160 110"
                      fill="none"
                      stroke="url(#scoreGrad)"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray="220"
                      strokeDashoffset="10"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
                    <div className="text-3xl font-bold text-slate-900">825</div>
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700">Excellent</div>
                  </div>
                </div>

                <div className="mt-3 w-full rounded-lg bg-emerald-50 px-3 py-2 text-center text-xs text-emerald-700">
                  +18 points since last month
                </div>
              </div>
            </div>

            {/* Score factors + history */}
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-900">Score Factors</h3>
                <p className="text-xs text-slate-500">What's influencing your score.</p>
                <ul className="mt-4 space-y-3">
                  {CREDIT_FACTORS.map((f) => (
                    <li key={f.label}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-700">{f.label}</span>
                        <span className={f.good ? 'text-emerald-600' : 'text-amber-600'}>{f.status}</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${f.good ? 'bg-emerald-500' : 'bg-amber-500'}`}
                          style={{ width: `${f.pct}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-900">6-Month Trend</h3>
                <p className="text-xs text-slate-500">Score history, monthly.</p>
                <div className="mt-4 flex items-end justify-between gap-2" style={{ height: '120px' }}>
                  {SCORE_HISTORY.map((h) => (
                    <div key={h.month} className="flex flex-1 flex-col items-center gap-1">
                      <div className="flex w-full flex-1 items-end justify-center">
                        <div
                          className="w-full max-w-[22px] rounded-t bg-gradient-to-t from-brand-500 to-brand-700"
                          style={{ height: `${Math.min(100, ((h.score - 760) / 80) * 100)}%` }}
                          title={`${h.score}`}
                        />
                      </div>
                      <span className="text-[10px] text-slate-500">{h.month}</span>
                      <span className="text-[10px] font-semibold text-slate-700">{h.score}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Credit score range legend */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm text-xs text-slate-600">
            <span className="font-semibold text-slate-700">Score ranges:</span>
            <LegendItem color="bg-red-500" label="300–579 Poor" />
            <LegendItem color="bg-amber-500" label="580–669 Fair" />
            <LegendItem color="bg-yellow-400" label="670–739 Good" />
            <LegendItem color="bg-emerald-500" label="740–799 Very Good" />
            <LegendItem color="bg-emerald-700" label="800–850 Excellent" />
            <span className="ml-auto inline-flex items-center gap-1 text-emerald-600">
              <ArrowUpRight className="h-3.5 w-3.5" /> Trending up
            </span>
          </div>
        </section>

        {/* Quick Transfer + Recent Transactions */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Quick Transfer */}
          <section className="lg:col-span-1">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <ArrowLeftRight className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-slate-900">Quick Transfer</h2>
                  <p className="text-xs text-slate-500">Send money to any Truity account.</p>
                </div>
              </div>

              <form onSubmit={handleTransfer} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-600">From account</label>
                  <select
                    value={fromId}
                    onChange={(e) => {
                      setFromId(e.target.value);
                      setTransferError(null);
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  >
                    {accounts.map((a) => (
                      <option key={a.id} value={a.id} disabled={a.kind === 'credit'}>
                        {a.label} — {a.kind === 'credit' ? `${formatDollars(a.limit ?? 0)} limit` : formatDollars(a.balance)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-600">Destination bank</label>
                  <BankSelect
                    value={toBankName}
                    onChange={(name) => {
                      setToBankName(name);
                      setTransferError(null);
                    }}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-600">Destination account number</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={toAccountNumber}
                    onChange={(e) => {
                      setToAccountNumber(e.target.value.replace(/[^\d]/g, ''));
                      setTransferError(null);
                    }}
                    placeholder="e.g. 8841297350"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-600">Routing number</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={toRoutineNumber}
                    onChange={(e) => {
                      setToRoutineNumber(e.target.value.replace(/[^\d]/g, ''));
                      setTransferError(null);
                    }}
                    placeholder="9-digit routing number"
                    maxLength={9}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-600">Amount (USD)</label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0.01"
                      value={amount}
                      onChange={(e) => {
                        setAmount(e.target.value);
                        setTransferError(null);
                      }}
                      placeholder="0.00"
                      className="w-full rounded-lg border border-slate-300 bg-white px-8 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                    />
                  </div>
                  {fromAccount && fromAccount.kind !== 'credit' && (
                    <div className="mt-1 text-xs text-slate-500">
                      Available: <span className="font-medium text-slate-700">{formatDollars(fromAccount.balance)}</span>
                    </div>
                  )}
                </div>

                {transferError && (
                  <div className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-xs text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                    <span>{transferError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={transferring}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800 disabled:opacity-60"
                >
                  {transferring ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowLeftRight className="h-4 w-4" />}
                  {transferring ? 'Processing…' : 'Send Transfer'}
                </button>
              </form>

              <div className="mt-4 flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
                <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
                <span>Transfers between Truity accounts are processed instantly. External transfers may take 1–3 business days.</span>
              </div>
            </div>
          </section>

          {/* Recent Transactions */}
          <section className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-brand-700" />
                  <h2 className="text-base font-semibold text-slate-900">Recent Transactions</h2>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search merchant, category…"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-9 py-2 text-sm outline-none transition focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100 sm:w-56"
                    />
                  </div>
                  <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                    {(['All', 'Success', 'Pending'] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => setStatusFilter(s)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                          statusFilter === s ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {filteredTxns.length === 0 ? (
                <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                    <Search className="h-6 w-6" />
                  </div>
                  <div className="mt-3 text-sm font-medium text-slate-700">No matching transactions</div>
                  <div className="mt-1 text-xs text-slate-500">Try a different search or filter.</div>
                </div>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {filteredTxns.map((t) => {
                    const isCredit = t.amount >= 0;
                    return (
                      <li key={t.id} className="flex items-center justify-between gap-3 px-5 py-3.5 transition hover:bg-slate-50">
                        <div className="flex min-w-0 items-center gap-3">
                          <div
                            className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${
                              isCredit ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {isCredit ? <TrendingUp className="h-5 w-5" /> : <ArrowLeftRight className="h-5 w-5" />}
                          </div>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-medium text-slate-900">{t.merchant}</div>
                            <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                              <span>{formatTxDate(t.date)}</span>
                              <span className="text-slate-300">•</span>
                              <span className="truncate">{t.accountLabel}</span>
                              <span className="text-slate-300">•</span>
                              <span className="capitalize">{t.category}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-shrink-0 items-center gap-3">
                          <div className="text-right">
                            <div className={`text-sm font-semibold ${isCredit ? 'text-emerald-600' : 'text-slate-900'}`}>
                              {isCredit ? '+' : ''}
                              {formatDollars(t.amount)}
                            </div>
                          </div>
                          <StatusBadge status={t.status} />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Other Truity transfer weights info card */}
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900">All Truity Credit Union transfer options</h3>
              <p className="mt-1 text-xs text-slate-500">Every way to move money from your Truity accounts.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {TRANSFER_METHODS.map((m) => (
                  <div key={m.title} className="flex items-start gap-3 rounded-xl bg-slate-50 p-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                      <m.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-800">{m.title}</div>
                      <div className="text-xs text-slate-500">{m.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Investment Weight Dashboard */}
        <section className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Investment Weight</h2>
            <button
              onClick={() => setSelectedAccount(accounts.find((a) => a.kind === 'investment') ?? null)}
              className="text-xs font-semibold text-brand-700 hover:text-brand-800"
            >
              Open investment account →
            </button>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {/* Weight composition card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900">Portfolio Composition</h3>
              <p className="text-xs text-slate-500">Allocation across holdings.</p>
              <div className="mt-4 space-y-2.5">
                {INVESTMENT_HOLDINGS.slice(0, 6).map((h, i) => {
                  const colors = ['bg-brand-600', 'bg-emerald-500', 'bg-amber-500', 'bg-sky-500', 'bg-rose-500', 'bg-violet-500'];
                  return (
                    <div key={h.symbol}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1.5">
                          <span className={`inline-block h-2.5 w-2.5 rounded-full ${colors[i % colors.length]}`} />
                          <span className="font-medium text-slate-700">{h.symbol}</span>
                        </span>
                        <span className="font-semibold text-slate-900">{h.weight}%</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div className={`h-full rounded-full ${colors[i % colors.length]}`} style={{ width: `${Math.min(100, h.weight * 4)}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Investment record status */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900">Investment Records</h3>
              <p className="text-xs text-slate-500">Pending & complete transactions.</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-emerald-50 p-3 ring-1 ring-inset ring-emerald-200">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700">Complete</div>
                  <div className="mt-1 text-2xl font-bold text-emerald-700">8</div>
                  <div className="text-[10px] text-emerald-600">Settled orders</div>
                </div>
                <div className="rounded-xl bg-amber-50 p-3 ring-1 ring-inset ring-amber-200">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-amber-700">Pending</div>
                  <div className="mt-1 text-2xl font-bold text-amber-700">2</div>
                  <div className="text-[10px] text-amber-600">Awaiting settlement</div>
                </div>
              </div>
              <div className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
                <div className="flex items-center justify-between">
                  <span>YTD return</span>
                  <span className="font-bold text-emerald-600">+14.6%</span>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span>Total dividends (12 mo)</span>
                  <span className="font-semibold text-slate-900">$14,213.05</span>
                </div>
              </div>
            </div>

            {/* Income / business yield card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900">Income & Yield Summary</h3>
              <p className="text-xs text-slate-500">Earnings across accounts.</p>
              <div className="mt-4 space-y-3">
                <YieldRow label="Business account APY" value="3.75%" amount={formatDollars(28401750 * 0.0375)} tone="amber" />
                <YieldRow label="Savings APY" value="4.85%" amount={formatDollars(3785150 * 0.0485)} tone="brand" />
                <YieldRow label="Investment YTD" value="14.6%" amount={formatDollars(18425000 * 0.146)} tone="emerald" />
              </div>
              <button
                onClick={() => setSelectedAccount(accounts.find((a) => a.kind === 'business') ?? null)}
                className="mt-4 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
              >
                Open business income account →
              </button>
            </div>
          </div>
        </section>

        {/* Withdraw Funds */}
        <WithdrawFundsSection
          availableBalance={totalAvailable}
          onWithdrawComplete={handleWithdrawComplete}
        />

        {/* Member reviews & trust signals */}
        <section className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">What members say</h2>
              <p className="text-xs text-slate-400">Verified reviews from Truity Credit Union members.</p>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 shadow-sm">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="text-sm font-bold text-slate-900">4.9</span>
              <span className="text-xs text-slate-500">/ 5 · 12,480 reviews</span>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((r) => (
              <div
                key={r.author}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${i < r.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`}
                      />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-slate-200" />
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">"{r.text}"</p>
                <div className="mt-4 flex items-center gap-2.5 border-t border-slate-100 pt-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                    {r.author.charAt(0)}
                  </div>
                  <div className="leading-tight">
                    <div className="text-xs font-semibold text-slate-800">{r.author}</div>
                    <div className="text-[10px] text-slate-400">{r.location} · {r.tenure}</div>
                  </div>
                  <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                    <CheckCircle2 className="h-3 w-3" /> Verified
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Trust badges row */}
          <div className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_BADGES.map((b) => (
              <div key={b.label} className="flex items-center gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <b.icon className="h-5 w-5" />
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-semibold text-slate-800">{b.label}</div>
                  <div className="text-xs text-slate-500">{b.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-10 border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Truity Federal Credit Union. NMLS #1234567. Insured by NCUA. Equal Housing Lender.
        </footer>
      </main>

      <ToastContainer toasts={toasts} onClose={closeToast} />
      <AccountDrawer account={selectedAccount} onClose={() => setSelectedAccount(null)} />
    </div>
  );
}

const TRANSFER_METHODS = [
  { title: 'Quick Transfer', desc: 'Between your Truity accounts — instant', icon: ArrowLeftRight },
  { title: 'External Transfer', desc: 'To other banks via account + routing number', icon: ArrowLeftRight },
  { title: 'Wire Transfer', desc: 'Same-day domestic & international wires', icon: TrendingUp },
  { title: 'Truity-to-Truity', desc: 'Send to another member by account number', icon: ShieldCheck },
  { title: 'Bill Pay', desc: 'Schedule one-time or recurring payments', icon: CheckCircle2 },
  { title: 'Zelle®', desc: 'Send to friends using just an email or phone', icon: Copy },
];

const CREDIT_FACTORS = [
  { label: 'Payment history', status: 'Excellent', pct: 99, good: true },
  { label: 'Credit utilization', status: 'Excellent', pct: 94, good: true },
  { label: 'Length of credit', status: 'Excellent', pct: 92, good: true },
  { label: 'Credit mix', status: 'Good', pct: 80, good: true },
  { label: 'New credit inquiries', status: 'Good', pct: 78, good: true },
];

const SCORE_HISTORY = [
  { month: 'May', score: 782 },
  { month: 'Jun', score: 796 },
  { month: 'Jul', score: 803 },
  { month: 'Aug', score: 812 },
  { month: 'Sep', score: 818 },
  { month: 'Oct', score: 825 },
];

const REVIEWS = [
  {
    author: 'Marcus T.',
    location: 'Wichita, KS',
    tenure: 'Member since 2012',
    rating: 5,
    text: 'Truity rebuilt my credit from the ground up. My score jumped 180 points and I got approved for my first mortgage at a rate I didn\'t think was possible.',
  },
  {
    author: 'Danielle R.',
    location: 'Bartlesville, OK',
    tenure: 'Member since 2019',
    rating: 5,
    text: 'The mobile app is smoother than any big bank I\'ve used. Transfers are instant and the security center gives me total peace of mind every time I log in.',
  },
  {
    author: 'Priya S.',
    location: 'Kansas City, MO',
    tenure: 'Member since 2021',
    rating: 5,
    text: 'I switched from Chase and have zero regrets. No surprise fees, real humans answer the phone, and my savings actually earn something. Best financial decision I\'ve made.',
  },
];

const TRUST_BADGES = [
  { label: 'NCUA Insured', desc: 'Deposits protected to $250,000', icon: ShieldCheck },
  { label: '256-bit Encryption', desc: 'Bank-grade security on every session', icon: Lock },
  { label: 'A+ BBB Rating', desc: 'Accredited since 2003', icon: CheckCircle2 },
  { label: '4.9 / 5 Member Score', desc: '12,480 verified reviews', icon: Star },
];

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`inline-block h-2.5 w-2.5 rounded-full ${color}`} />
      {label}
    </span>
  );
}

function YieldRow({
  label,
  value,
  amount,
  tone,
}: {
  label: string;
  value: string;
  amount: string;
  tone: 'amber' | 'brand' | 'emerald';
}) {
  const tones = {
    amber: 'text-amber-700 bg-amber-50 ring-amber-200',
    brand: 'text-brand-700 bg-brand-50 ring-brand-200',
    emerald: 'text-emerald-700 bg-emerald-50 ring-emerald-200',
  } as const;
  return (
    <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
      <span className="text-xs text-slate-600">{label}</span>
      <div className="flex items-center gap-2">
        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 ring-inset ${tones[tone]}`}>{value}</span>
        <span className="text-xs font-semibold text-slate-900">{amount}</span>
      </div>
    </div>
  );
}

interface PartnerBank {
  name: string;
  short: string;
  type: 'Credit Union' | 'Bank';
  color: string;
}

const PARTNER_BANKS: PartnerBank[] = [
  { name: 'Truity Credit Union', short: 'Truity', type: 'Credit Union', color: 'bg-brand-600' },
  { name: 'JPMorgan Chase Bank', short: 'Chase', type: 'Bank', color: 'bg-blue-700' },
  { name: 'Bank of America', short: 'BoA', type: 'Bank', color: 'bg-red-600' },
  { name: 'Wells Fargo', short: 'WF', type: 'Bank', color: 'bg-amber-600' },
  { name: 'Citibank', short: 'Citi', type: 'Bank', color: 'bg-sky-600' },
  { name: 'U.S. Bank', short: 'USB', type: 'Bank', color: 'bg-rose-600' },
  { name: 'PNC Bank', short: 'PNC', type: 'Bank', color: 'bg-orange-600' },
  { name: 'Capital One', short: 'CO', type: 'Bank', color: 'bg-slate-800' },
  { name: 'TD Bank', short: 'TD', type: 'Bank', color: 'bg-green-700' },
  { name: 'Goldman Sachs Bank USA', short: 'GS', type: 'Bank', color: 'bg-indigo-700' },
  { name: 'Ally Bank', short: 'Ally', type: 'Bank', color: 'bg-purple-600' },
  { name: 'Charles Schwab Bank', short: 'Schwab', type: 'Bank', color: 'bg-teal-700' },
  { name: 'Navy Federal Credit Union', short: 'NFCU', type: 'Credit Union', color: 'bg-blue-900' },
  { name: 'PenFed Credit Union', short: 'PenFed', type: 'Credit Union', color: 'bg-blue-800' },
  { name: 'Bethpage Federal Credit Union', short: 'BFCU', type: 'Credit Union', color: 'bg-emerald-700' },
  { name: 'Alliant Credit Union', short: 'Alliant', type: 'Credit Union', color: 'bg-cyan-700' },
];

function BankSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (name: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PARTNER_BANKS;
    return PARTNER_BANKS.filter(
      (b) => b.name.toLowerCase().includes(q) || b.short.toLowerCase().includes(q)
    );
  }, [query]);

  const selected = PARTNER_BANKS.find((b) => b.name === value) ?? null;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-2 rounded-lg border bg-white px-3 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${
          open ? 'border-brand-500 ring-2 ring-brand-100' : 'border-slate-300'
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {selected ? (
            <>
              <span className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md text-[10px] font-bold text-white ${selected.color}`}>
                {selected.short.slice(0, 2)}
              </span>
              <span className="truncate font-medium text-slate-800">{selected.name}</span>
              <span className="hidden flex-shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500 sm:inline">
                {selected.type}
              </span>
            </>
          ) : (
            <>
              <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-400">
                <Building2 className="h-4 w-4" />
              </span>
              <span className="text-slate-400">Select destination bank</span>
            </>
          )}
        </span>
        <ChevronDown className={`h-4 w-4 flex-shrink-0 text-slate-400 transition ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute z-40 mt-1 w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
          <div className="border-b border-slate-100 p-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search banks…"
                autoFocus
                className="w-full rounded-md border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-2 text-xs outline-none transition focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100"
              />
            </div>
          </div>
          <ul role="listbox" className="max-h-56 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <li className="px-3 py-3 text-center text-xs text-slate-400">No banks found</li>
            ) : (
              filtered.map((b) => (
                <li key={b.name}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={value === b.name}
                    onClick={() => {
                      onChange(b.name);
                      setOpen(false);
                      setQuery('');
                    }}
                    className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm transition hover:bg-slate-50 ${
                      value === b.name ? 'bg-brand-50 text-brand-800' : 'text-slate-700'
                    }`}
                  >
                    <span className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md text-[10px] font-bold text-white ${b.color}`}>
                      {b.short.slice(0, 2)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{b.name}</span>
                      <span className="text-[10px] uppercase tracking-wide text-slate-400">{b.type}</span>
                    </span>
                    {value === b.name && <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-brand-600" />}
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: TxnStatus }) {
  if (status === 'Success') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
        <CheckCircle2 className="h-3 w-3" /> Success
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
      <Clock className="h-3 w-3" /> Pending
    </span>
  );
}

function formatTxDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
