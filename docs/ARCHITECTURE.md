# AURIX - Architecture

## Overview

AURIX is three surfaces on one ledger: a public marketing site, a customer banking app and a separate admin app. All money state derives from one append-only ledger. No balance is ever trusted from the browser.

## Ledger

The ledger is the source of truth.

- Every money movement is an immutable ledger entry: debit or credit, amount, currency, counterparty, category, status, reference and idempotency key.
- Entries are append-only. Corrections are new reversing entries, never edits or deletes.
- Balances are computed server-side as the sum of ledger entries for an account. The client displays a balance, it never supplies one.
- Every transfer carries a unique reference (for example `AUR-261287D101`) and an idempotency key. Replaying the same key returns the original result with no second debit.
- Transfers check funds server-side before posting. Insufficient funds fail before any entry is written.
- Reconciliation hooks: each entry records its provider reference when a real provider is attached, so ledger totals can be reconciled against provider settlement reports.

## Authentication

- Registration, login and logout with server-side sessions.
- Passwords are hashed server-side (scrypt in the hosted demo). Plaintext passwords are never stored or logged.
- Simulated email verification and password reset flows in the demo. Real launch must use a real email provider and time-limited, single-use tokens.
- Protected routes: unauthenticated requests to customer or admin surfaces are redirected to sign-in.
- Sessions and devices are listed in settings, and sessions can be revoked.

## Roles and RBAC

Admin roles are enforced server-side, not by hiding buttons:

| Role | Can do |
| --- | --- |
| Super Administrator | Everything, including role management and restrictions |
| Operations Administrator | Customer support, transaction review, restrictions |
| Compliance Officer | KYC review and approval, fraud review |
| Customer Support | View customers and transactions, respond to issues |

A Support-role attempt to approve KYC is refused by the server, even if the client is tampered with. Every admin action is written to the audit log.

## KYC flow

1. Customer submits identity: name, date of birth, ID type and number, document reference.
2. Status becomes Pending. Document numbers are masked in display (for example `••••`).
3. A Compliance Officer or Super Administrator reviews in the admin KYC queue and approves or rejects with a reason.
4. The customer sees the resulting status: Pending, Approved or Rejected.
5. Real launch replaces the simulated document store with a KYC provider (for example Smile ID or Dojah) and BVN/NIN verification. Raw identity documents must live in private storage, never in a public bucket.

## Simulated provider adapters

All external money movement is behind adapters with a common interface, so a simulated adapter can be swapped for a real one without changing the ledger or the UI:

- `PaymentsAdapter`: top-ups and payouts. Simulated in the demo, Paystack in the real Phase 0.
- `CardsAdapter`: card creation, freeze, spend authorisation. Simulated in the demo, issuer partner in the real Phase 3.
- `KycAdapter`: identity verification. Simulated in the demo, KYC provider in the real Phase 2.

Each adapter call is labelled simulated or real in the UI and in the ledger entry, so a simulated success is never presented as a real payment.

## Data model

Core entities:

- `User`: id, name, email, password hash, role, KYC status, created at.
- `Account`: id, user id, account number, currency (NGN primary, USD display only), status.
- `LedgerEntry`: id, account id, type (debit/credit), amount, currency, category, counterparty, reference, idempotency key, status, created at.
- `Beneficiary`: id, user id, name, handle, account reference.
- `VirtualCard`: id, user id, last four, status (active/frozen), spending limit, expiry.
- `Budget` and `SavingsGoal`: id, user id, category or name, target, current, period.
- `Notification`: id, user id, type, title, body, read flag, created at.
- `KycCase`: id, user id, ID type, masked ID number, document reference, status, reviewer, reason.
- `FraudAlert`: id, related transaction, risk reason, status, created at.
- `AuditLogEntry`: id, actor, role, action, target, timestamp. Append-only.

## API surface (hosted demo)

Server actions, all authenticated and role-checked:

- Auth: register, login, logout, verify email (simulated), request password reset (simulated).
- Dashboard: balance, income and expense totals, spending split, recent transactions.
- Transfers: list beneficiaries, name enquiry, create transfer (idempotent), transfer history, receipt.
- Cards: list cards, create card, freeze or unfreeze, set limit, card transactions, simulated spend.
- Analytics: spending by category, monthly trends, budgets, savings goals and contributions.
- Transactions: search, filter by category and date range, detail, receipt, pagination.
- Notifications: list, mark read, mark all read.
- Settings: profile update, password change, sessions list and revoke, preferences.
- KYC: submit, status.
- Admin: overview metrics, customer search and profile, restrict or unrestrict, transaction monitoring and flagging, KYC review, fraud alerts, audit log.

## Security measures

- Server-side balance calculation and funds checks.
- Idempotency on all money operations.
- Password hashing, session tokens, protected routes.
- Role enforcement on the server for every admin action.
- Masked identity numbers, private document storage.
- Append-only audit log for admin actions.
- No privileged credentials in client code. No real payment keys in this repository.

## Non-goals for the demo

Real deposits, withdrawals, interbank transfers, card issuance and custody are disabled by design until licensed providers and compliance arrangements exist.
