# Truity — Full Project Source Export (Part 1 of 2)

# Truity — Full Project Source Export

Copy everything below into Claude. It contains the complete project: config, source, and database migrations. Recreate the files at the listed paths, then run `npm install` and `npm run dev`.

---

```html
// ==== FILE: index.html ====
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23174edd' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 21h18'/%3E%3Cpath d='M3 10h18'/%3E%3Cpath d='M5 6l7-3 7 3'/%3E%3Cpath d='M4 10v11'/%3E%3Cpath d='M20 10v11'/%3E%3Cpath d='M8 14v3'/%3E%3Cpath d='M12 14v3'/%3E%3Cpath d='M16 14v3'/%3E%3C/svg%3E" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Truity Credit Union — Member-Owned Banking</title>
    <meta property="og:image" content="https://bolt.new/static/og_default.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="https://bolt.new/static/og_default.png" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

```

```json
// ==== FILE: package.json ====
{
  "name": "vite-react-typescript-starter",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview",
    "typecheck": "tsc --noEmit -p tsconfig.app.json"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.57.4",
    "lucide-react": "^0.446.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.30.6"
  },
  "devDependencies": {
    "@eslint/js": "^9.9.1",
    "@types/react": "^18.3.5",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.18",
    "eslint": "^9.9.1",
    "eslint-plugin-react-hooks": "^5.1.0-rc.0",
    "eslint-plugin-react-refresh": "^0.4.11",
    "globals": "^15.9.0",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "typescript": "^5.5.3",
    "typescript-eslint": "^8.3.0",
    "vite": "^5.4.2"
  }
}

```

```ts
// ==== FILE: vite.config.ts ====
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});

```

```js
// ==== FILE: tailwind.config.js ====
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef6ff',
          100: '#d9ecff',
          200: '#bcdbff',
          300: '#8ec4ff',
          400: '#59a3ff',
          500: '#3380fc',
          600: '#1d62f1',
          700: '#174edd',
          800: '#1940c4',
          900: '#1a3a9e',
          950: '#14255e',
        },
        truity: {
          charcoal: '#1f2933',
          'charcoal-light': '#2c3845',
          'charcoal-soft': '#3a4a5a',
          orange: {
            50: '#fff3ea',
            100: '#ffe0cc',
            200: '#ffc299',
            300: '#ff9d5c',
            400: '#ff7d2e',
            500: '#f5641a',
            600: '#e2550c',
            700: '#bd440c',
            800: '#973713',
            900: '#7a3013',
          },
          gold: {
            50: '#fff8e6',
            100: '#fdeec0',
            200: '#fadf86',
            300: '#f5c94a',
            400: '#edb32a',
            500: '#d99a1a',
            600: '#b87d14',
            700: '#926114',
            800: '#784e17',
            900: '#653f18',
          },
          success: {
            50: '#e9f7ef',
            100: '#c8ecd5',
            200: '#92d8ad',
            300: '#57bd7e',
            400: '#2fa45c',
            500: '#1a8a48',
            600: '#136d39',
            700: '#115830',
            800: '#104827',
            900: '#0d3a22',
          },
          neutral: {
            50: '#f7f8fa',
            100: '#eef0f4',
            200: '#e0e3e9',
            300: '#ccd2db',
            400: '#aab2c0',
            500: '#7c8595',
            600: '#5a6573',
          },
          'card-white': '#ffffff',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card-truity': '0 1px 2px rgba(31,41,51,0.04), 0 4px 16px rgba(31,41,51,0.06)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scan: {
          '0%': { transform: 'translateY(-10px)', opacity: '0.2' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(22px)', opacity: '0.2' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.4s ease-out both',
        scan: 'scan 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

```

```js
// ==== FILE: postcss.config.js ====
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

```

```json
// ==== FILE: tsconfig.json ====
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}

```

```json
// ==== FILE: tsconfig.app.json ====
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",

    /* Path alias — depth-invariant imports for src (@/foo === src/foo from any file) */
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    },

    /* Linting */
    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}

```

```json
// ==== FILE: tsconfig.node.json ====
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,

    /* Linting */
    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["vite.config.ts"]
}

```

```css
// ==== FILE: src/index.css ====
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
}

@layer utilities {
  @keyframes toast-in {
    from {
      opacity: 0;
      transform: translateY(12px) scale(0.98);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
  .animate-toast-in {
    animation: toast-in 0.28s cubic-bezier(0.21, 1.02, 0.73, 1) both;
  }
}

```

```tsx
// ==== FILE: src/main.tsx ====
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

```

```tsx
// ==== FILE: src/App.tsx ====
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { LoginPage } from '@/pages/LoginPage';
import { MfaVerifyPage } from '@/pages/MfaVerifyPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { SecurityMatrixPage } from '@/pages/SecurityMatrixPage';
import { WithdrawalMethodsPage } from '@/pages/WithdrawalMethodsPage';
import { Loader2 } from 'lucide-react';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Loader2 className="h-6 w-6 animate-spin text-brand-700" />
      </div>
    );
  }
  if (!user) {
    return <Navigate to="/login" replace state={{ from: '/dashboard' }} />;
  }
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/verify" element={<MfaVerifyPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/security"
        element={
          <ProtectedRoute>
            <SecurityMatrixPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/withdrawals"
        element={
          <ProtectedRoute>
            <WithdrawalMethodsPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

```

```ts
// ==== FILE: src/vite-env.d.ts ====
/// <reference types="vite/client" />

```

```tsx
// ==== FILE: src/components/AccountDrawer.tsx ====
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

```

```tsx
// ==== FILE: src/components/FaceScanIcon.tsx ====
interface IconProps {
  className?: string;
  scanning?: boolean;
}

/**
 * Crisp inline SVG face recognition (biometric) icon.
 * When `scanning` is true, a horizontal scan line animates across the face frame.
 */
export function FaceScanIcon({ className = 'h-6 w-6', scanning = false }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Corner brackets — face detection frame */}
      <path d="M6 14V10a4 4 0 0 1 4-4h4" />
      <path d="M34 6h4a4 4 0 0 1 4 4v4" />
      <path d="M42 34v4a4 4 0 0 1-4 4h-4" />
      <path d="M14 42h-4a4 4 0 0 1-4-4v-4" />

      {/* Face landmarks */}
      <circle cx="18" cy="20" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="30" cy="20" r="1.4" fill="currentColor" stroke="none" />
      <path d="M19.5 30c1.5 1.6 3 2.2 4.5 2.2s3-0.6 4.5-2.2" />

      {scanning && (
        <line
          x1="10"
          y1="24"
          x2="38"
          y2="24"
          stroke="currentColor"
          strokeWidth={1.25}
          className="animate-scan"
          style={{ transformOrigin: 'center' }}
        />
      )}
    </svg>
  );
}

/** Shield-check security icon used in the security matrix headers. */
export function ShieldKeyIcon({ className = 'h-6 w-6' }: IconProps) {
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
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
      <circle cx="12" cy="11" r="1.6" fill="currentColor" stroke="none" />
      <path d="M12 12.6V15" />
    </svg>
  );
}

```

```tsx
// ==== FILE: src/components/Toast.tsx ====
import { useEffect, type ReactNode } from 'react';
import { CheckCircle2, X, AlertCircle, Info } from 'lucide-react';

export type ToastKind = 'success' | 'error' | 'info';

export interface ToastData {
  id: string;
  kind: ToastKind;
  title: string;
  message?: string;
}

export function Toast({ toast, onClose }: { toast: ToastData; onClose: (id: string) => void }) {
  useEffect(() => {
    const t = setTimeout(() => onClose(toast.id), 4200);
    return () => clearTimeout(t);
  }, [toast.id, onClose]);

  const config: Record<ToastKind, { icon: ReactNode; ring: string; bg: string; iconColor: string }> = {
    success: {
      icon: <CheckCircle2 className="h-5 w-5" />,
      ring: 'ring-emerald-200',
      bg: 'bg-white',
      iconColor: 'text-emerald-600',
    },
    error: {
      icon: <AlertCircle className="h-5 w-5" />,
      ring: 'ring-red-200',
      bg: 'bg-white',
      iconColor: 'text-red-600',
    },
    info: {
      icon: <Info className="h-5 w-5" />,
      ring: 'ring-brand-200',
      bg: 'bg-white',
      iconColor: 'text-brand-600',
    },
  };

  const c = config[toast.kind];

  return (
    <div
      className={`pointer-events-auto flex w-full items-start gap-3 rounded-xl ${c.bg} p-4 shadow-xl ring-1 ${c.ring} animate-toast-in`}
    >
      <div className={`flex-shrink-0 ${c.iconColor}`}>{c.icon}</div>
      <div className="flex-1">
        <div className="text-sm font-semibold text-slate-900">{toast.title}</div>
        {toast.message && <div className="mt-0.5 text-xs text-slate-600">{toast.message}</div>}
      </div>
      <button
        onClick={() => onClose(toast.id)}
        className="flex-shrink-0 rounded-md p-0.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        aria-label="Close"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function ToastContainer({
  toasts,
  onClose,
}: {
  toasts: ToastData[];
  onClose: (id: string) => void;
}) {
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-full max-w-sm flex-col gap-3">
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onClose={onClose} />
      ))}
    </div>
  );
}

```

```tsx
// ==== FILE: src/components/WithdrawFundsSection.tsx ====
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

```

```tsx
// ==== FILE: src/context/AuthContext.tsx ====
import { createContext, useContext, useState, type ReactNode } from 'react';

export interface DemoUser {
  username: string;
  displayName: string;
}

interface AuthContextValue {
  user: DemoUser | null;
  loading: boolean;
  mfaPending: boolean;
  signIn: (username: string, password: string, remember: boolean) => { ok: boolean; error?: string };
  completeMfa: (code: string) => { ok: boolean; error?: string };
  cancelMfa: () => void;
  signOut: () => void;
}

const DEMO_USERNAME = 'SFCkateTom';
const DEMO_PASSWORD = '@KatieFam23';
const DEMO_MFA_CODE = '123456';
const STORAGE_KEY = 'truity_demo_session';

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  mfaPending: false,
  signIn: () => ({ ok: false }),
  completeMfa: () => ({ ok: false }),
  cancelMfa: () => {},
  signOut: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as DemoUser;
    } catch {
      // ignore
    }
    return null;
  });
  const [loading] = useState(false);
  const [mfaPending, setMfaPending] = useState(false);
  const [pendingRemember, setPendingRemember] = useState(true);

  const persistUser = (u: DemoUser, remember: boolean) => {
    setUser(u);
    try {
      const key = STORAGE_KEY;
      const data = JSON.stringify(u);
      if (remember) localStorage.setItem(key, data);
      else sessionStorage.setItem(key, data);
    } catch {
      // ignore
    }
  };

  const signIn = (username: string, password: string, remember: boolean) => {
    if (username.trim() === DEMO_USERNAME && password === DEMO_PASSWORD) {
      setPendingRemember(remember);
      setMfaPending(true);
      return { ok: true };
    }
    return { ok: false, error: 'Invalid username or password. Try the test credential shown below.' };
  };

  const completeMfa = (code: string) => {
    if (code.trim() === DEMO_MFA_CODE) {
      const u: DemoUser = { username: DEMO_USERNAME, displayName: 'Kate Tom' };
      persistUser(u, pendingRemember);
      setMfaPending(false);
      return { ok: true };
    }
    return { ok: false, error: 'The code you entered is incorrect. Please try again.' };
  };

  const cancelMfa = () => {
    setMfaPending(false);
    setPendingRemember(true);
  };

  const signOut = () => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, mfaPending, signIn, completeMfa, cancelMfa, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export const DEMO_CREDENTIALS = { username: DEMO_USERNAME, password: DEMO_PASSWORD, mfaCode: DEMO_MFA_CODE };

```

```ts
// ==== FILE: src/lib/mockData.ts ====
export type AccountKind = 'checking' | 'savings' | 'credit' | 'investment' | 'business';

export interface MockAccount {
  id: string;
  label: string;
  kind: AccountKind;
  balance: number; // available balance, in dollars
  limit?: number; // credit limit, in dollars
  routineNumber: string;
  accountNumber: string; // full, masked in UI
  apy?: number; // annual percentage yield (savings / investment)
  ytdReturn?: number; // year-to-date return percentage (investment)
  availableCredit?: number; // credit card available credit
  minPayment?: number; // credit card minimum payment due
  dueDate?: string; // credit card payment due date
}

// Exact balances from the spec, plus investment & business accounts.
export const MOCK_ACCOUNTS: MockAccount[] = [
  {
    id: 'checking',
    label: 'Checking Account',
    kind: 'checking',
    balance: 520430.57,
    routineNumber: '021000021',
    accountNumber: '8841297350',
  },
  {
    id: 'savings',
    label: 'Savings Account',
    kind: 'savings',
    balance: 3785150.0,
    routineNumber: '021000021',
    accountNumber: '8841297361',
    apy: 4.85,
  },
  {
    id: 'credit',
    label: 'Credit Card',
    kind: 'credit',
    balance: 0, // current charges (none)
    limit: 128050000.0,
    routineNumber: '021000021',
    accountNumber: '8841297372',
    availableCredit: 128050000.0,
    minPayment: 0,
    dueDate: '2026-11-15',
  },
  {
    id: 'investment',
    label: 'Investment Account',
    kind: 'investment',
    balance: 18425000.0,
    routineNumber: '021000021',
    accountNumber: '8841297383',
    apy: 8.42,
    ytdReturn: 14.6,
  },
  {
    id: 'business',
    label: 'Business Income Account',
    kind: 'business',
    balance: 28401750.0,
    routineNumber: '021000021',
    accountNumber: '8841297394',
    apy: 3.75,
  },
  {
    id: 'credit2',
    label: 'Platinum Travel Card',
    kind: 'credit',
    balance: 1450.0,
    limit: 50000.0,
    routineNumber: '021000021',
    accountNumber: '8841297401',
    availableCredit: 48550.0,
    minPayment: 45.0,
    dueDate: '2026-11-20',
  },
  {
    id: 'credit3',
    label: 'Cash Back Rewards Card',
    kind: 'credit',
    balance: 890.25,
    limit: 25000.0,
    routineNumber: '021000021',
    accountNumber: '8841297412',
    availableCredit: 24109.75,
    minPayment: 25.0,
    dueDate: '2026-11-28',
  },
  {
    id: 'credit4',
    label: 'Everyday Low APR Card',
    kind: 'credit',
    balance: 0,
    limit: 15000.0,
    routineNumber: '021000021',
    accountNumber: '8841297423',
    availableCredit: 15000.0,
    minPayment: 0,
    dueDate: '2026-12-05',
  },
];

export type TxnStatus = 'Success' | 'Pending';

export interface MockTransaction {
  id: string;
  merchant: string;
  date: string; // ISO
  amount: number; // negative = debit, positive = credit
  accountLabel: string;
  status: TxnStatus;
  category: string;
}

export const MOCK_TRANSACTIONS: MockTransaction[] = [
  { id: 't1', merchant: 'Whole Foods Market', date: '2026-10-18', amount: -142.36, accountLabel: 'Checking Account', status: 'Success', category: 'Groceries' },
  { id: 't2', merchant: 'Shell Gas Station', date: '2026-10-17', amount: -58.12, accountLabel: 'Credit Card', status: 'Success', category: 'Fuel' },
  { id: 't3', merchant: 'Payroll Deposit — Truity Inc.', date: '2026-10-16', amount: 8650.0, accountLabel: 'Checking Account', status: 'Success', category: 'Income' },
  { id: 't4', merchant: 'Amazon', date: '2026-10-16', amount: -39.99, accountLabel: 'Credit Card', status: 'Pending', category: 'Shopping' },
  { id: 't5', merchant: 'Interest Earned', date: '2026-10-15', amount: 1280.45, accountLabel: 'Savings Account', status: 'Success', category: 'Interest' },
  { id: 't6', merchant: 'Netflix', date: '2026-10-14', amount: -22.99, accountLabel: 'Credit Card', status: 'Success', category: 'Subscription' },
  { id: 't7', merchant: 'Transfer to Savings', date: '2026-10-13', amount: -2000.0, accountLabel: 'Checking Account', status: 'Success', category: 'Transfer' },
  { id: 't8', merchant: 'Delta Airlines', date: '2026-10-12', amount: -487.5, accountLabel: 'Credit Card', status: 'Pending', category: 'Travel' },
  { id: 't9', merchant: 'Starbucks', date: '2026-10-11', amount: -6.85, accountLabel: 'Checking Account', status: 'Success', category: 'Dining' },
  { id: 't10', merchant: 'Direct Deposit — Freelance', date: '2026-10-10', amount: 1250.0, accountLabel: 'Checking Account', status: 'Success', category: 'Income' },
  { id: 't11', merchant: 'Target', date: '2026-10-09', amount: -84.27, accountLabel: 'Credit Card', status: 'Success', category: 'Shopping' },
  { id: 't12', merchant: 'ATM Withdrawal', date: '2026-10-08', amount: -300.0, accountLabel: 'Checking Account', status: 'Pending', category: 'Cash' },
];

/* ---------- Investment holdings ---------- */

export interface InvestmentHolding {
  symbol: string;
  name: string;
  shares: number;
  price: number;
  value: number;
  ytd: number; // percent return YTD
  weight: number; // percent of portfolio
  status: TxnStatus; // live order settlement status
}

export const INVESTMENT_HOLDINGS: InvestmentHolding[] = [
  { symbol: 'VTI', name: 'Vanguard Total Stock Market ETF', shares: 1240, price: 284.12, value: 352308.8, ytd: 18.4, weight: 24.6, status: 'Success' },
  { symbol: 'AAPL', name: 'Apple Inc.', shares: 320, price: 231.5, value: 74080.0, ytd: 22.1, weight: 5.2, status: 'Success' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', shares: 280, price: 428.9, value: 120092.0, ytd: 19.8, weight: 8.4, status: 'Success' },
  { symbol: 'VOO', name: 'Vanguard S&P 500 ETF', shares: 180, price: 552.34, value: 99421.2, ytd: 15.2, weight: 6.9, status: 'Success' },
  { symbol: 'BND', name: 'Vanguard Total Bond ETF', shares: 600, price: 72.45, value: 43470.0, ytd: 3.1, weight: 3.0, status: 'Success' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', shares: 95, price: 143.71, value: 13652.45, ytd: 27.6, weight: 0.9, status: 'Pending' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', shares: 140, price: 188.4, value: 26376.0, ytd: 21.3, weight: 1.8, status: 'Success' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 110, price: 176.89, value: 19457.9, ytd: 16.9, weight: 1.4, status: 'Success' },
  { symbol: 'JPM', name: 'JPMorgan Chase & Co.', shares: 210, price: 242.1, value: 50841.0, ytd: 12.4, weight: 3.6, status: 'Success' },
  { symbol: 'TSLA', name: 'Tesla Inc.', shares: 75, price: 261.3, value: 19597.5, ytd: -8.2, weight: 1.4, status: 'Pending' },
];

/* ---------- Investment transaction ledger ---------- */

export const INVESTMENT_TRANSACTIONS: MockTransaction[] = [
  { id: 'iv1', merchant: 'Buy VTI — 40 shares', date: '2026-10-17', amount: -11364.8, accountLabel: 'Investment Account', status: 'Success', category: 'Buy' },
  { id: 'iv2', merchant: 'Dividend — MSFT', date: '2026-10-15', amount: 840.0, accountLabel: 'Investment Account', status: 'Success', category: 'Dividend' },
  { id: 'iv3', merchant: 'Buy AAPL — 20 shares', date: '2026-10-14', amount: -4630.0, accountLabel: 'Investment Account', status: 'Success', category: 'Buy' },
  { id: 'iv4', merchant: 'Sell TSLA — 25 shares', date: '2026-10-12', amount: 6532.5, accountLabel: 'Investment Account', status: 'Pending', category: 'Sell' },
  { id: 'iv5', merchant: 'Dividend — VOO', date: '2026-10-10', amount: 1193.05, accountLabel: 'Investment Account', status: 'Success', category: 'Dividend' },
  { id: 'iv6', merchant: 'Buy NVDA — 15 shares', date: '2026-10-08', amount: -2155.65, accountLabel: 'Investment Account', status: 'Pending', category: 'Buy' },
  { id: 'iv7', merchant: 'Dividend — JPM', date: '2026-10-05', amount: 420.0, accountLabel: 'Investment Account', status: 'Success', category: 'Dividend' },
  { id: 'iv8', merchant: 'Rebalance — Bond allocation', date: '2026-10-03', amount: -5000.0, accountLabel: 'Investment Account', status: 'Success', category: 'Rebalance' },
  { id: 'iv9', merchant: 'Management fee — Q3', date: '2026-10-01', amount: -1875.0, accountLabel: 'Investment Account', status: 'Success', category: 'Fee' },
  { id: 'iv10', merchant: 'Dividend — AMZN', date: '2026-09-28', amount: 280.0, accountLabel: 'Investment Account', status: 'Success', category: 'Dividend' },
];

/* ---------- Business / income account transactions ---------- */

export const BUSINESS_TRANSACTIONS: MockTransaction[] = [
  { id: 'bi1', merchant: 'Client Invoice — Halcyon Dynamics', date: '2026-10-18', amount: 185000.0, accountLabel: 'Business Income Account', status: 'Success', category: 'Revenue' },
  { id: 'bi2', merchant: 'Payroll — 14 employees', date: '2026-10-17', amount: -64200.0, accountLabel: 'Business Income Account', status: 'Success', category: 'Payroll' },
  { id: 'bi3', merchant: 'Stripe Payout — Online store', date: '2026-10-16', amount: 48230.5, accountLabel: 'Business Income Account', status: 'Success', category: 'Revenue' },
  { id: 'bi4', merchant: 'AWS Cloud Services', date: '2026-10-15', amount: -8400.0, accountLabel: 'Business Income Account', status: 'Success', category: 'Operations' },
  { id: 'bi5', merchant: 'Client Invoice — Vertex Labs', date: '2026-10-14', amount: 92000.0, accountLabel: 'Business Income Account', status: 'Pending', category: 'Revenue' },
  { id: 'bi6', merchant: 'Office Lease — Q4', date: '2026-10-12', amount: -14500.0, accountLabel: 'Business Income Account', status: 'Success', category: 'Operations' },
  { id: 'bi7', merchant: 'Merchant Fee — Visa/MC', date: '2026-10-11', amount: -1240.75, accountLabel: 'Business Income Account', status: 'Success', category: 'Fees' },
  { id: 'bi8', merchant: 'Interest Earned', date: '2026-10-10', amount: 8912.4, accountLabel: 'Business Income Account', status: 'Success', category: 'Interest' },
  { id: 'bi9', merchant: 'Wire — Supplier (Shenzhen)', date: '2026-10-09', amount: -38600.0, accountLabel: 'Business Income Account', status: 'Pending', category: 'Operations' },
  { id: 'bi10', merchant: 'Client Invoice — Apex Holdings', date: '2026-10-07', amount: 124500.0, accountLabel: 'Business Income Account', status: 'Success', category: 'Revenue' },
  { id: 'bi11', merchant: 'Insurance Premium', date: '2026-10-05', amount: -4200.0, accountLabel: 'Business Income Account', status: 'Success', category: 'Operations' },
  { id: 'bi12', merchant: 'Quarterly Tax Payment', date: '2026-10-03', amount: -28400.0, accountLabel: 'Business Income Account', status: 'Success', category: 'Tax' },
];

/* ---------- Credit card transaction history ---------- */

export const CREDIT_CARD_TRANSACTIONS: MockTransaction[] = [
  { id: 'cc1', merchant: 'Shell Gas Station', date: '2026-10-17', amount: -58.12, accountLabel: 'Credit Card', status: 'Success', category: 'Fuel' },
  { id: 'cc2', merchant: 'Amazon', date: '2026-10-16', amount: -39.99, accountLabel: 'Credit Card', status: 'Pending', category: 'Shopping' },
  { id: 'cc3', merchant: 'Netflix', date: '2026-10-14', amount: -22.99, accountLabel: 'Credit Card', status: 'Success', category: 'Subscription' },
  { id: 'cc4', merchant: 'Delta Airlines', date: '2026-10-12', amount: -487.5, accountLabel: 'Credit Card', status: 'Pending', category: 'Travel' },
  { id: 'cc5', merchant: 'Target', date: '2026-10-09', amount: -84.27, accountLabel: 'Credit Card', status: 'Success', category: 'Shopping' },
  { id: 'cc6', merchant: 'Apple Store', date: '2026-10-06', amount: -1299.0, accountLabel: 'Credit Card', status: 'Success', category: 'Electronics' },
  { id: 'cc7', merchant: 'Cheesecake Factory', date: '2026-10-05', amount: -118.4, accountLabel: 'Credit Card', status: 'Success', category: 'Dining' },
  { id: 'cc8', merchant: 'Uber', date: '2026-10-04', amount: -24.6, accountLabel: 'Credit Card', status: 'Success', category: 'Transport' },
  { id: 'cc9', merchant: 'Spotify', date: '2026-10-03', amount: -11.99, accountLabel: 'Credit Card', status: 'Success', category: 'Subscription' },
  { id: 'cc10', merchant: 'Best Buy', date: '2026-10-02', amount: -349.99, accountLabel: 'Credit Card', status: 'Pending', category: 'Electronics' },
  { id: 'cc11', merchant: 'Hilton Hotels', date: '2026-10-01', amount: -842.0, accountLabel: 'Credit Card', status: 'Success', category: 'Travel' },
  { id: 'cc12', merchant: 'Costco Wholesale', date: '2026-09-30', amount: -212.35, accountLabel: 'Credit Card', status: 'Success', category: 'Shopping' },
];

/* ---------- Checking account transactions ---------- */

export const CHECKING_TRANSACTIONS: MockTransaction[] = [
  { id: 'ck1', merchant: 'Whole Foods Market', date: '2026-10-18', amount: -142.36, accountLabel: 'Checking Account', status: 'Success', category: 'Groceries' },
  { id: 'ck2', merchant: 'Payroll Deposit — Truity Inc.', date: '2026-10-16', amount: 8650.0, accountLabel: 'Checking Account', status: 'Success', category: 'Income' },
  { id: 'ck3', merchant: 'Transfer to Savings', date: '2026-10-13', amount: -2000.0, accountLabel: 'Checking Account', status: 'Success', category: 'Transfer' },
  { id: 'ck4', merchant: 'Starbucks', date: '2026-10-11', amount: -6.85, accountLabel: 'Checking Account', status: 'Success', category: 'Dining' },
  { id: 'ck5', merchant: 'Direct Deposit — Freelance', date: '2026-10-10', amount: 1250.0, accountLabel: 'Checking Account', status: 'Success', category: 'Income' },
  { id: 'ck6', merchant: 'ATM Withdrawal', date: '2026-10-08', amount: -300.0, accountLabel: 'Checking Account', status: 'Pending', category: 'Cash' },
  { id: 'ck7', merchant: 'Mortgage Payment', date: '2026-10-07', amount: -2850.0, accountLabel: 'Checking Account', status: 'Success', category: 'Housing' },
  { id: 'ck8', merchant: 'Electric Bill — Evergy', date: '2026-10-06', amount: -187.42, accountLabel: 'Checking Account', status: 'Success', category: 'Utilities' },
  { id: 'ck9', merchant: 'Transfer to Investment', date: '2026-10-05', amount: -15000.0, accountLabel: 'Checking Account', status: 'Success', category: 'Transfer' },
  { id: 'ck10', merchant: 'Costco Gas', date: '2026-10-04', amount: -52.18, accountLabel: 'Checking Account', status: 'Success', category: 'Fuel' },
];

/* ---------- Savings account transactions ---------- */

export const SAVINGS_TRANSACTIONS: MockTransaction[] = [
  { id: 'sv1', merchant: 'Interest Earned', date: '2026-10-15', amount: 1280.45, accountLabel: 'Savings Account', status: 'Success', category: 'Interest' },
  { id: 'sv2', merchant: 'Transfer from Checking', date: '2026-10-13', amount: 2000.0, accountLabel: 'Savings Account', status: 'Success', category: 'Transfer' },
  { id: 'sv3', merchant: 'Interest Earned', date: '2026-10-01', amount: 1247.18, accountLabel: 'Savings Account', status: 'Success', category: 'Interest' },
  { id: 'sv4', merchant: 'Transfer from Checking', date: '2026-09-28', amount: 3500.0, accountLabel: 'Savings Account', status: 'Success', category: 'Transfer' },
  { id: 'sv5', merchant: 'Interest Earned', date: '2026-09-15', amount: 1189.62, accountLabel: 'Savings Account', status: 'Success', category: 'Interest' },
  { id: 'sv6', merchant: 'Emergency withdrawal', date: '2026-09-10', amount: -5000.0, accountLabel: 'Savings Account', status: 'Success', category: 'Withdrawal' },
  { id: 'sv7', merchant: 'Interest Earned', date: '2026-09-01', amount: 1156.34, accountLabel: 'Savings Account', status: 'Success', category: 'Interest' },
  { id: 'sv8', merchant: 'Transfer from Business', date: '2026-08-28', amount: 25000.0, accountLabel: 'Savings Account', status: 'Success', category: 'Transfer' },
];

export function formatDollars(n: number): string {
  const sign = n < 0 ? '-' : '';
  const abs = Math.abs(n);
  return `${sign}$${abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatCompact(n: number): string {
  const sign = n < 0 ? '-' : '';
  const abs = Math.abs(n);
  if (abs >= 1_000_000_000) return `${sign}$${(abs / 1_000_000_000).toFixed(2)}B`;
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(2)}M`;
  if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(1)}K`;
  return `${sign}$${abs.toFixed(0)}`;
}

export function maskAccountNumber(num: string): string {
  if (num.length <= 4) return num;
  return `••••${num.slice(-4)}`;
}

/* ---------- Per-account transaction lookup ---------- */

export const ACCOUNT_TRANSACTIONS: Record<string, MockTransaction[]> = {
  checking: CHECKING_TRANSACTIONS,
  savings: SAVINGS_TRANSACTIONS,
  credit: CREDIT_CARD_TRANSACTIONS,
  investment: INVESTMENT_TRANSACTIONS,
  business: BUSINESS_TRANSACTIONS,
};

```

```ts
// ==== FILE: src/lib/withdrawals.ts ====
export type WithdrawalMethodKey =
  | 'bank_transfer'
  | 'paypal'
  | 'stripe'
  | 'crypto'
  | 'direct_deposit'
  | 'wire';

export interface WithdrawalMethod {
  key: WithdrawalMethodKey;
  label: string;
  description: string;
  feePercent: number; // percent of amount
  flatFeeCents: number; // flat fee in cents
  minCents: number;
  maxCents: number;
  processingTime: string;
  currency: string;
}

export const WITHDRAWAL_METHODS: WithdrawalMethod[] = [
  {
    key: 'bank_transfer',
    label: 'Bank Transfer',
    description: 'Standard ACH transfer to your linked bank account.',
    feePercent: 0.5,
    flatFeeCents: 0,
    minCents: 1000,
    maxCents: 5000000,
    processingTime: '2–3 business days',
    currency: 'USD',
  },
  {
    key: 'paypal',
    label: 'PayPal',
    description: 'Instant transfer to your verified PayPal account.',
    feePercent: 1.5,
    flatFeeCents: 25,
    minCents: 500,
    maxCents: 500000,
    processingTime: 'Instant – 24 hours',
    currency: 'USD',
  },
  {
    key: 'stripe',
    label: 'Stripe',
    description: 'Payout to your Stripe-connected debit card.',
    feePercent: 1.0,
    flatFeeCents: 50,
    minCents: 500,
    maxCents: 1000000,
    processingTime: '1–2 business days',
    currency: 'USD',
  },
  {
    key: 'crypto',
    label: 'Crypto',
    description: 'Withdraw to a BTC, ETH, or USDC wallet address.',
    feePercent: 0.0,
    flatFeeCents: 150,
    minCents: 2500,
    maxCents: 2000000,
    processingTime: '10–60 minutes',
    currency: 'USD',
  },
  {
    key: 'direct_deposit',
    label: 'Direct Deposit',
    description: 'Next-day deposit to your verified bank account.',
    feePercent: 0.25,
    flatFeeCents: 0,
    minCents: 1000,
    maxCents: 2500000,
    processingTime: '1 business day',
    currency: 'USD',
  },
  {
    key: 'wire',
    label: 'Wire Transfer',
    description: 'Same-day domestic or international wire.',
    feePercent: 0.0,
    flatFeeCents: 2500,
    minCents: 5000,
    maxCents: 10000000,
    processingTime: 'Same business day',
    currency: 'USD',
  },
];

export function getMethod(key: WithdrawalMethodKey): WithdrawalMethod {
  return WITHDRAWAL_METHODS.find((m) => m.key === key) ?? WITHDRAWAL_METHODS[0];
}

export function computeFee(method: WithdrawalMethod, amountCents: number): number {
  const percent = Math.round((amountCents * method.feePercent) / 100);
  return percent + method.flatFeeCents;
}

export interface WithdrawalRecord {
  id: string;
  methodKey: WithdrawalMethodKey;
  methodLabel: string;
  amountCents: number;
  feeCents: number;
  netCents: number;
  destination: string;
  createdAt: string;
  status: 'pending' | 'completed' | 'failed';
}

const STORAGE_KEY = 'truity_withdrawals';

export function loadWithdrawals(): WithdrawalRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as WithdrawalRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveWithdrawal(record: WithdrawalRecord): WithdrawalRecord[] {
  const all = [record, ...loadWithdrawals()];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // ignore
  }
  return all;
}

export function maskDestination(value: string, kind: WithdrawalMethodKey): string {
  const v = value.trim();
  if (kind === 'paypal') {
    const [name, domain] = v.split('@');
    if (domain) {
      const masked = name.length > 2 ? `${name.slice(0, 2)}${'*'.repeat(Math.max(1, name.length - 2))}` : name;
      return `${masked}@${domain}`;
    }
    return v;
  }
  if (kind === 'crypto') {
    if (v.length <= 8) return v;
    return `${v.slice(0, 6)}…${v.slice(-4)}`;
  }
  // bank / direct deposit / wire — account numbers
  const digits = v.replace(/[^\d]/g, '');
  if (digits.length <= 4) return digits;
  return `••••${digits.slice(-4)}`;
}

export function dollarsToCents(d: number): number {
  return Math.round(d * 100);
}

export function centsToDollars(c: number): number {
  return c / 100;
}

export function formatCents(c: number): string {
  const sign = c < 0 ? '-' : '';
  const abs = Math.abs(c);
  return `${sign}$${(abs / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export interface FieldConfig {
  name: string;
  label: string;
  placeholder: string;
  type: 'text' | 'email' | 'number';
  inputMode?: 'numeric' | 'email' | 'text';
  maxLength?: number;
  helper?: string;
  validate: (value: string) => string | null;
}

export function fieldsForMethod(kind: WithdrawalMethodKey): FieldConfig[] {
  switch (kind) {
    case 'bank_transfer':
    case 'direct_deposit':
      return [
        {
          name: 'bankName',
          label: 'Bank name',
          placeholder: 'e.g. Truity Credit Union',
          type: 'text',
          validate: (v) => (v.trim().length < 2 ? 'Enter the destination bank name.' : null),
        },
        {
          name: 'accountNumber',
          label: 'Account number',
          placeholder: '6–12 digit account number',
          type: 'text',
          inputMode: 'numeric',
          maxLength: 12,
          validate: (v) => {
            const d = v.replace(/[^\d]/g, '');
            if (!d) return 'Enter the destination account number.';
            if (!/^\d{6,12}$/.test(d)) return 'Account number must be 6–12 digits.';
            return null;
          },
        },
        {
          name: 'routingNumber',
          label: 'Routing number',
          placeholder: '9-digit routing number',
          type: 'text',
          inputMode: 'numeric',
          maxLength: 9,
          validate: (v) => {
            const d = v.replace(/[^\d]/g, '');
            if (!d) return 'Enter the routing number.';
            if (!/^\d{9}$/.test(d)) return 'Routing number must be exactly 9 digits.';
            return null;
          },
        },
      ];
    case 'paypal':
      return [
        {
          name: 'paypalEmail',
          label: 'PayPal email',
          placeholder: 'Enter your PayPal email address',
          type: 'email',
          inputMode: 'email',
          validate: (v) => {
            if (!v.trim()) return 'Enter your PayPal email address.';
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())) return 'Enter a valid email address.';
            return null;
          },
        },
      ];
    case 'stripe':
      return [
        {
          name: 'cardLast4',
          label: 'Debit card last 4 digits',
          placeholder: 'e.g. 4242',
          type: 'text',
          inputMode: 'numeric',
          maxLength: 4,
          validate: (v) => {
            const d = v.replace(/[^\d]/g, '');
            if (!d) return 'Enter the last 4 digits of your debit card.';
            if (!/^\d{4}$/.test(d)) return 'Enter exactly 4 digits.';
            return null;
          },
        },
        {
          name: 'cardName',
          label: 'Name on card',
          placeholder: 'Full name as printed on the card',
          type: 'text',
          validate: (v) => (v.trim().length < 2 ? 'Enter the name on the card.' : null),
        },
      ];
    case 'crypto':
      return [
        {
          name: 'walletAddress',
          label: 'Wallet address',
          placeholder: 'Enter your BTC, ETH, or USDC wallet address',
          type: 'text',
          helper: 'Double-check the address — crypto transfers cannot be reversed.',
          validate: (v) => {
            const t = v.trim();
            if (t.length < 10) return 'Enter a valid wallet address.';
            if (!/^[a-zA-Z0-9]+$/.test(t)) return 'Wallet addresses are alphanumeric only.';
            return null;
          },
        },
      ];
    case 'wire':
      return [
        {
          name: 'bankName',
          label: 'Beneficiary bank name',
          placeholder: 'e.g. JPMorgan Chase Bank',
          type: 'text',
          validate: (v) => (v.trim().length < 2 ? 'Enter the beneficiary bank name.' : null),
        },
        {
          name: 'accountNumber',
          label: 'Beneficiary account number',
          placeholder: '6–12 digit account number',
          type: 'text',
          inputMode: 'numeric',
          maxLength: 12,
          validate: (v) => {
            const d = v.replace(/[^\d]/g, '');
            if (!d) return 'Enter the beneficiary account number.';
            if (!/^\d{6,12}$/.test(d)) return 'Account number must be 6–12 digits.';
            return null;
          },
        },
        {
          name: 'routingNumber',
          label: 'Routing / SWIFT code',
          placeholder: '9-digit routing or SWIFT/BIC code',
          type: 'text',
          validate: (v) => {
            const t = v.trim();
            if (!t) return 'Enter the routing or SWIFT code.';
            const digits = t.replace(/[^\d]/g, '');
            const isRouting = /^\d{9}$/.test(digits);
            const isSwift = /^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(t);
            if (!isRouting && !isSwift) return 'Enter a 9-digit routing number or a valid SWIFT/BIC code.';
            return null;
          },
        },
      ];
  }
}

```

```tsx
// ==== FILE: src/pages/DashboardPage.tsx ====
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

```

```tsx
