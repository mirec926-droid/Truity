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
