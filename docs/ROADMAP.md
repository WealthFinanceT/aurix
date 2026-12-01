# AURIX - Roadmap: from demo to real

All costs and timelines are estimates from research in December 2026. Confirm current figures with the CAC, the payment provider and the partner bank before committing money.

## Phase 0: Become a real company, take real payments

**Goal:** a registered company that can legally accept real money through a licensed payment provider. AURIX still holds no customer funds itself at this stage.

- Register a private limited company (Ltd) with the CAC. DIY cost around ₦24,000 to ₦29,000 for share capital up to ₦1m (₦10,000 CAC fee, ₦8,500 stamp duty, ₦500 name reservation, portal charges). Through an agent, ₦60,000 to ₦100,000. Keep authorised share capital at the ₦100,000 minimum to control stamp duty. Timeline: days to a few weeks.
- Open a corporate bank account in the company name. Timeline: one to three weeks, depends on the bank and documents.
- Onboard Paystack as the payment provider. No setup or monthly fee, pay per transaction: 1.5% + ₦100 local, capped at ₦2,000, and 3.9% + ₦100 on international cards, with next working day settlement. Payouts to Nigerian banks cost ₦10, ₦25 or ₦50 by amount band. Paystack has a Starter tier that lets a business go live before CAC registration is complete.
- Wire the real Paystack adapter into AURIX for top-ups and payouts, behind the existing adapter interface. Keep the simulated adapter for the demo environment only.
- Exit criteria: a customer can top up with a real card and the money settles to the company account, with the ledger entry reconciled to the Paystack settlement report.

## Phase 1: Partner bank / BaaS

**Goal:** real accounts and wallets under a licensed partner, so AURIX can hold customer balances legally without owning a licence.

- Do not apply for our own CBN licence at this stage. A Mobile Money Operator licence needs ₦2 billion capital, a Payment Service Bank ₦5 billion, and a Payment Solution Service Provider ₦100 million.
- Select a partner bank or BaaS provider. Evaluate licence validity, partner health, data ownership, exit terms, tech reliability, uptime and pricing (setup, monthly fees and revenue share are negotiated, not published).
- Sign the partnership, complete their compliance onboarding, and integrate accounts, wallets and settlement behind the adapter interface.
- Exit criteria: pilot customers hold real balances in partner accounts, with reconciliation running daily.

## Phase 2: Real KYC

**Goal:** identity verification that a regulator and a partner bank will accept.

- Onboard a KYC provider such as Smile ID or Dojah for BVN and NIN verification, document checks and liveness where required.
- Replace the simulated KYC adapter. Store document references only, with raw documents in private storage.
- Define approval, rejection and escalation rules with the compliance lead, and log every decision in the audit trail.
- Exit criteria: a new customer can complete KYC in the app and be approved or rejected by a real check, not a manual demo toggle.

## Phase 3: Real cards, last

**Goal:** virtual cards that actually spend, issued by a licensed issuer partner.

- Cards are the most expensive and hardest part: issuer partnership, card scheme rules, spend controls, fraud monitoring and dispute handling.
- Launch with tight limits, a small pilot group and manual fraud review before any wide release.
- Exit criteria: a pilot customer makes a real purchase on a virtual card, the authorisation flows through the ledger, and a freeze blocks a spend in real time.

## What we will not do

- Take deposits or hold customer funds without a licensed partner in the chain.
- Issue cards without an issuer partner.
- Present simulated transactions as real, at any stage.
- Launch lending, savings or investment products without the relevant licence or SEC registration.

## Timeline, honest version

- Phase 0: one to two months.
- Phase 1: three to six months, partner dependent.
- Phase 2: runs alongside Phase 1, one to two months once a provider is chosen.
- Phase 3: after Phases 0 to 2 are stable, three to six months.

A full CBN licence, if ever pursued, takes 12 to 24 months and is a separate decision, not part of this roadmap.
