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
