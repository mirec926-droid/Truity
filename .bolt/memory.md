# Project memory

## Product intent & audience

- App name: **Truity** — a banking/fintech-style web app.
- Identified pages/flows: login, MFA verification, account dashboard, security matrix (explains how security features work), withdrawal methods selection, withdraw funds flow with a pending-withdrawals section.
- Audience: end users managing secure accounts and withdrawals; emphasis on trust and security.

## Brand personality & voice

- Security-focused, trustworthy, professional fintech tone.
- "Truity" name suggests truth/trust — brand leans into transparency (security matrix page reinforces this).

## Visual design & UX direction

- Multi-step secure flows: login → MFA → dashboard → withdrawal; UX should feel guided and reassurance-driven.
- Pending-withdrawals section implies transaction status/list UI patterns.
- Security matrix suggests feature-explainer layout (cards/rows with lucide icons).

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind CSS, lucide-react icons, `@/` path alias to `src/`. Global build/design instructions live in `.bolt/prompt` (see there; not restated here).
- No extra UI/icon/theme packages unless necessary or requested.

## Open questions & assumptions

- Exact original creation prompt unknown — inferred from page structure; user was offered a rewrite.
- Withdrawal methods list contents and dashboard data model not yet specified.
- Whether app targets real backend/API or demo/mock data is unresolved.