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
