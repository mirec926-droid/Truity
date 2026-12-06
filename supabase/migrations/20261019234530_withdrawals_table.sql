/*
# Withdrawals table

## Overview
Adds a `withdrawals` table so member withdrawal requests are persisted.
Each withdrawal records the method (bank_transfer, paypal, stripe, crypto,
direct_deposit, wire), destination details, amount, fee, and a status
lifecycle (pending -> completed | failed).

This is a multi-user app with a sign-in screen. The table is owner-scoped
to the authenticated member via `auth.uid()` and the owner column defaults
to `auth.uid()` so inserts that omit it still satisfy the INSERT policy.

## Tables

### withdrawals
- `id` (uuid, PK).
- `user_id` (uuid, NOT NULL, DEFAULT auth.uid()) — owning member.
- `method` (text, NOT NULL) — withdrawal method key.
- `method_label` (text, NOT NULL) — human-readable method name.
- `amount_cents` (bigint, NOT NULL) — gross withdrawal amount in cents (positive).
- `fee_cents` (bigint, NOT NULL DEFAULT 0) — withdrawal fee in cents.
- `net_cents` (bigint, NOT NULL) — amount after fee, in cents.
- `destination` (text, NOT NULL) — masked/summarized destination reference (e.g. last 4, email handle, wallet prefix). Sensitive full values are NOT stored.
- `details` (jsonb, nullable) — non-sensitive metadata about the request (e.g. bank name, processing estimate).
- `status` (text, NOT NULL DEFAULT 'pending') — pending | completed | failed.
- `created_at` (timestamptz, NOT NULL DEFAULT now()).

## Security
- RLS enabled on `withdrawals`.
- Owner-scoped CRUD policies (select/insert/update/delete) using `auth.uid() = user_id`.
- All policies target `authenticated` (this app has a sign-in screen).

## Notes
1. Amounts stored in integer cents to avoid floating point issues.
2. Only a masked/summarized destination is stored; full account numbers, wallet
   addresses, and PayPal emails are never persisted in `destination`.
3. `details` is used for non-sensitive display metadata only.
4. Index on `user_id` for efficient per-member listing.
*/

CREATE TABLE IF NOT EXISTS withdrawals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  method text NOT NULL,
  method_label text NOT NULL,
  amount_cents bigint NOT NULL,
  fee_cents bigint NOT NULL DEFAULT 0,
  net_cents bigint NOT NULL,
  destination text NOT NULL,
  details jsonb,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE withdrawals ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_withdrawals" ON withdrawals;
CREATE POLICY "select_own_withdrawals" ON withdrawals
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_withdrawals" ON withdrawals;
CREATE POLICY "insert_own_withdrawals" ON withdrawals
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_withdrawals" ON withdrawals;
CREATE POLICY "update_own_withdrawals" ON withdrawals
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_withdrawals" ON withdrawals;
CREATE POLICY "delete_own_withdrawals" ON withdrawals
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_withdrawals_user_id ON withdrawals(user_id);
CREATE INDEX IF NOT EXISTS idx_withdrawals_created_at ON withdrawals(created_at DESC);