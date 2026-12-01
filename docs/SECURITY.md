# AURIX - Security

## Status

AURIX is a demonstration product. This document describes the security measures in the demo and the measures required before real money moves.

## What the demo does protect

- **Ledger integrity.** Money state comes from an append-only ledger. Entries are never edited or deleted. Corrections are reversing entries.
- **Server-side balances.** Balances are computed on the server from ledger entries. The browser never supplies a balance, and users cannot edit their own balance.
- **Idempotency.** Money operations carry idempotency keys. Replaying a request returns the original result without a second debit.
- **Funds checks.** Transfers check funds server-side before posting.
- **Password handling.** Passwords are hashed server-side. Plaintext passwords are never stored or logged.
- **Authorisation.** Customer routes require a session. Admin actions require a session and a permitted role, enforced on the server. Hiding a button is not treated as security.
- **Audit trail.** Admin actions are written to an append-only audit log with actor, role, action, target and timestamp.
- **Identity masking.** KYC identity numbers are masked in display, and document references are stored, not raw documents in the demo.
- **No secrets in this repo.** No API keys, no database credentials, no real payment keys. Demo logins in this repo are demo-only and unlock demo data only.

## What is simulated, and why it matters

Transfers, top-ups, card spends and KYC verification in the demo are simulated. A simulated success is labelled simulated in the UI and in the ledger. It proves the workflow and the ledger logic, not a real payment.

## What real launch requires

- Real secrets in a secret manager, rotated, never in code or in this repo.
- A real email provider with time-limited, single-use verification and reset tokens.
- Rate limiting, brute force protection and lockouts on login, transfer and KYC endpoints.
- Real KYC provider, private document storage, and data retention and deletion rules.
- Fraud monitoring, velocity checks, device and session risk signals, and a manual review queue.
- Daily reconciliation between the ledger and every provider settlement report, with breaks investigated the same day.
- Backups, disaster recovery, and an incident response plan.
- Independent security review and penetration testing before handling real customer funds.
- Audit logging shipped to tamper resistant storage, with alerting on privileged actions.

## Reporting a vulnerability

Do not open a public issue with exploit details. Contact the founder privately with a description, steps to reproduce and the impact you observed. We will acknowledge, fix and disclose responsibly.
