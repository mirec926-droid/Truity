import { useEffect, useMemo, useState } from 'react';
import {
  X,
  Landmark,
  Wallet,
  PiggyBank,
  CreditCard,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Clock,
  Building2,
  Search,
  PieChart,
  ArrowLeftRight,
  Lock,
  Download,
  Percent,
  Calendar,
} from 'lucide-react';
import {
  type MockAccount,
  type MockTransaction,
  type TxnStatus,
  type AccountKind,
  type InvestmentHolding,
  INVESTMENT_HOLDINGS,
  ACCOUNT_TRANSACTIONS,
  formatDollars,
  formatCompact,
  maskAccountNumber,
} from '@/lib/mockData';

const KIND_ICON: Record<AccountKind, typeof Wallet> = {
  checking: Wallet,
  savings: PiggyBank,
  credit: CreditCard,
  investment: PieChart,
  business: Building2,
};

const KIND_LABEL: Record<AccountKind, string> = {
  checking: 'Checking',
  savings: 'Savings',
  credit: 'Credit Card',
  investment: 'Investment',
  business: 'Business',
};

interface AccountDrawerProps {
  account: MockAccount | null;
  onClose: () => void;
}

export function AccountDrawer({ account, onClose }: AccountDrawerProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | TxnStatus>('All');

  // Lock body scroll while drawer is open
  useEffect(() => {
    if (account) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [account]);

  // Escape to close
  useEffect(() => {
    if (!account) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [account, onClose]);

  const accountTxns = useMemo<MockTransaction[]>(() => {
    if (!account) return [];
    return ACCOUNT_TRANSACTIONS[account.id] ?? [];
  }, [account]);

  const filteredTxns = useMemo(() => {
    const q = search.trim().toLowerCase();
    return accountTxns.filter((t) => {
      if (statusFilter !== 'All' && t.status !== statusFilter) return false;
      if (!q) return true;
      return (
        t.merchant.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [accountTxns, search, statusFilter]);

  if (!account) return null;

  const Icon = KIND_ICON[account.kind];
  const isCredit = account.kind === 'credit';
  const isInvestment = account.kind === 'investment';
  const isBusiness = account.kind === 'business';
  const isSavings = account.kind === 'savings';

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={`${account.label} details`}>
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm animate-[fade-in_0.2s_ease-out]"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col bg-slate-50 shadow-2xl animate-[slide-in_0.3s_cubic-bezier(0.16,1,0.3,1)]">
        {/* Header */}
        <div className="relative flex-shrink-0 overflow-hidden bg-gradient-to-br from-brand-800 to-brand-950 px-5 pb-6 pt-5 text-white sm:px-6">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-500/20 blur-2xl" />
          <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-emerald-400/10 blur-2xl" />

          <div className="relative flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-medium uppercase tracking-wider text-brand-200">
                  {KIND_LABEL[account.kind]} Account
                </div>
                <h2 className="text-lg font-bold tracking-tight">{account.label}</h2>
              </div>
            </div>
            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              aria-label="Close account details"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Balance */}
          <div className="relative mt-5">
            {isCredit ? (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs font-medium uppercase tracking-wider text-brand-200">Credit limit</div>
                  <div className="mt-1 text-2xl font-bold">{formatDollars(account.limit ?? 0)}</div>
                </div>
                <div>
                  <div className="text-xs font-medium uppercase tracking-wider text-brand-200">Available credit</div>
                  <div className="mt-1 text-2xl font-bold">{formatDollars(account.availableCredit ?? account.limit ?? 0)}</div>
                </div>
              </div>
            ) : (
              <>
                <div className="text-xs font-medium uppercase tracking-wider text-brand-200">
                  {isInvestment ? 'Portfolio value' : isBusiness ? 'Total balance' : 'Available balance'}
                </div>
                <div className="mt-1 text-3xl font-bold">{formatDollars(account.balance)}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {account.apy != null && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-400/30">
                      <Percent className="h-3 w-3" /> {account.apy}% APY
                    </span>
                  )}
                  {account.ytdReturn != null && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-400/30">
                      <TrendingUp className="h-3 w-3" /> +{account.ytdReturn}% YTD
                    </span>
                  )}
                  {isBusiness && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-white ring-1 ring-white/20">
                      <Building2 className="h-3 w-3" /> Commercial
                    </span>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Account meta */}
          <div className="relative mt-5 flex items-center gap-4 border-t border-white/10 pt-3 text-xs text-brand-200">
            <span className="font-medium text-white">{maskAccountNumber(account.accountNumber)}</span>
            <span className="text-white/30">|</span>
            <span>Routing {account.routineNumber}</span>
            {isCredit && account.dueDate && (
              <>
                <span className="text-white/30">|</span>
                <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> Due {account.dueDate}</span>
              </>
            )}
          </div>
        </div>

        {/* Quick actions */}
        <div className="flex flex-shrink-0 gap-2 border-b border-slate-200 bg-white px-5 py-3 sm:px-6">
          <DrawerAction icon={ArrowLeftRight} label="Transfer" />
          {!isCredit && <DrawerAction icon={Download} label="Withdraw" />}
          {isCredit && <DrawerAction icon={Lock} label="Lock card" />}
          {isInvestment && <DrawerAction icon={TrendingUp} label="Trade" />}
          {isSavings && <DrawerAction icon={Percent} label="Rates" />}
          <DrawerAction icon={Download} label="Statement" />
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {/* Investment holdings section */}
          {isInvestment && (
            <section className="mb-6">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">Portfolio Holdings</h3>
                <span className="text-xs text-slate-500">{INVESTMENT_HOLDINGS.length} positions</span>
              </div>

              {/* Allocation bar */}
              <div className="mb-4 flex h-2 w-full overflow-hidden rounded-full bg-slate-200">
                {INVESTMENT_HOLDINGS.slice(0, 6).map((h, i) => {
                  const colors = ['bg-brand-600', 'bg-emerald-500', 'bg-amber-500', 'bg-sky-500', 'bg-rose-500', 'bg-violet-500'];
                  return (
                    <div
                      key={h.symbol}
                      className={colors[i % colors.length]}
                      style={{ width: `${h.weight}%` }}
                      title={`${h.symbol} ${h.weight}%`}
                    />
                  );
                })}
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Symbol</th>
                      <th className="px-3 py-2 text-right font-semibold">Shares</th>
                      <th className="px-3 py-2 text-right font-semibold">Price</th>
                      <th className="px-3 py-2 text-right font-semibold">Value</th>
                      <th className="px-3 py-2 text-right font-semibold">YTD</th>
                      <th className="px-3 py-2 text-center font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {INVESTMENT_HOLDINGS.map((h) => (
                      <HoldingRow key={h.symbol} h={h} />
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Business income summary */}
          {isBusiness && (
            <section className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <StatCard label="YTD revenue" value="$2.84M" tone="emerald" />
              <StatCard label="YTD net income" value="$1.42M" tone="brand" />
              <StatCard label="Avg. monthly" value="$284K" tone="slate" />
              <StatCard label="Effective rate" value="21%" tone="amber" />
            </section>
          )}

          {/* Credit card statement summary */}
          {isCredit && (
            <section className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <StatCard label="Current balance" value={formatDollars(0)} tone="slate" />
              <StatCard label="Available credit" value={formatCompact(account.availableCredit ?? 0)} tone="emerald" />
              <StatCard label="Min. payment" value={formatDollars(account.minPayment ?? 0)} tone="amber" />
            </section>
          )}

          {/* Savings yield summary */}
          {isSavings && (
            <section className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <StatCard label="APY" value={`${account.apy}%`} tone="emerald" />
              <StatCard label="YTD interest" value="$48.7K" tone="brand" />
              <StatCard label="Next payout" value="Nov 1" tone="slate" />
            </section>
          )}

          {/* Transaction history */}
          <section>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Transaction History</h3>
              <span className="text-xs text-slate-500">{filteredTxns.length} records</span>
            </div>

            {/* Filters */}
            <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search transactions…"
                  className="w-full rounded-lg border border-slate-200 bg-white px-9 py-2 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                />
              </div>
              <div className="flex rounded-lg border border-slate-200 bg-white p-0.5">
                {(['All', 'Success', 'Pending'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                      statusFilter === s ? 'bg-brand-50 text-brand-700' : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Transaction list */}
            {filteredTxns.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white py-12 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <Search className="h-5 w-5" />
                </div>
                <div className="mt-2 text-sm font-medium text-slate-600">No matching transactions</div>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white">
                {filteredTxns.map((t) => {
                  const isCreditTxn = t.amount >= 0;
                  return (
                    <li key={t.id} className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-slate-50">
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full ${
                            isCreditTxn ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {isCreditTxn ? <ArrowDownRight className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-slate-900">{t.merchant}</div>
                          <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                            <span>{formatTxDate(t.date)}</span>
                            <span className="text-slate-300">•</span>
                            <span className="capitalize">{t.category}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-shrink-0 items-center gap-3">
                        <div className={`text-sm font-semibold ${isCreditTxn ? 'text-emerald-600' : 'text-slate-900'}`}>
                          {isCreditTxn ? '+' : ''}{formatDollars(t.amount)}
                        </div>
                        <DrawerStatusBadge status={t.status} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </div>

      <style>{`
        @keyframes fade-in { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slide-in { from { transform: translateX(100%) } to { transform: translateX(0) } }
      `}</style>
    </div>
  );
}

function DrawerAction({ icon: Icon, label }: { icon: typeof Wallet; label: string }) {
  return (
    <button
      type="button"
      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
    >
      <Icon className="h-3.5 w-3.5" /> {label}
    </button>
  );
}

function StatCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: 'emerald' | 'brand' | 'slate' | 'amber';
}) {
  const tones = {
    emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    brand: 'bg-brand-50 text-brand-700 ring-brand-200',
    slate: 'bg-slate-100 text-slate-700 ring-slate-200',
    amber: 'bg-amber-50 text-amber-700 ring-amber-200',
  } as const;
  return (
    <div className={`rounded-xl px-3 py-2.5 ring-1 ring-inset ${tones[tone]}`}>
      <div className="text-[10px] font-semibold uppercase tracking-wider opacity-70">{label}</div>
      <div className="mt-0.5 text-sm font-bold">{value}</div>
    </div>
  );
}

function HoldingRow({ h }: { h: InvestmentHolding }) {
  const up = h.ytd >= 0;
  return (
    <tr className="transition hover:bg-slate-50">
      <td className="px-3 py-2.5">
        <div className="font-semibold text-slate-900">{h.symbol}</div>
        <div className="max-w-[140px] truncate text-[10px] text-slate-400">{h.name}</div>
      </td>
      <td className="px-3 py-2.5 text-right tabular-nums text-slate-700">{h.shares.toLocaleString()}</td>
      <td className="px-3 py-2.5 text-right tabular-nums text-slate-700">${h.price.toFixed(2)}</td>
      <td className="px-3 py-2.5 text-right font-semibold tabular-nums text-slate-900">{formatDollars(h.value)}</td>
      <td className={`px-3 py-2.5 text-right tabular-nums font-semibold ${up ? 'text-emerald-600' : 'text-red-600'}`}>
        {up ? '+' : ''}{h.ytd}%
      </td>
      <td className="px-3 py-2.5 text-center">
        <DrawerStatusBadge status={h.status} compact />
      </td>
    </tr>
  );
}

function DrawerStatusBadge({ status, compact = false }: { status: TxnStatus; compact?: boolean }) {
  if (status === 'Success') {
    return (
      <span className={`inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-200 ${compact ? '' : 'text-xs'}`}>
        <CheckCircle2 className="h-3 w-3" /> {compact ? '' : 'Success'}
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 ring-1 ring-amber-200 ${compact ? '' : 'text-xs'}`}>
      <Clock className="h-3 w-3" /> {compact ? '' : 'Pending'}
    </span>
  );
}

function formatTxDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
