# AURIX - Compliance

## Status

AURIX holds no banking licence, no payment licence and no custody arrangement. It is a demonstration product. Nothing in this repository is legal advice. Confirm every requirement with a qualified Nigerian lawyer before launch.

## What AURIX is not

- Not a bank, not a microfinance bank, not a payment service bank.
- Not a licensed payment provider.
- Not a custodian of customer funds.
- Not a card issuer.
- Not an investment adviser or fund manager.

## What real launch requires in Nigeria

- A registered company (CAC) and a corporate bank account.
- A licensed partner in the chain for any activity that holds customer money: a partner bank or BaaS provider. Our own CBN licence is not the first step, and the capital requirements are large: Mobile Money Operator ₦2 billion, Payment Service Bank ₦5 billion, Payment Solution Service Provider ₦100 million.
- A licensed payment provider such as Paystack for collections and payouts.
- A real KYC provider for BVN and NIN verification, with AML and sanctions screening, transaction monitoring and suspicious activity reporting processes.
- Data protection compliance under the Nigeria Data Protection Act, including a privacy notice, lawful basis for processing, data minimisation, retention limits and breach notification.
- Consumer protection: clear fees, clear terms, complaints handling and dispute resolution.
- Tax registration and compliance (FIRS and state revenue service as applicable).
- If lending is ever added, the relevant lending licence and FCCPC registration. If savings or investment products are ever added, SEC registration.

## What the demo does

- KYC submission and review workflow, with masked identity numbers and status states (Pending, Approved, Rejected).
- Role based admin access, with Compliance Officer and Super Administrator roles for KYC decisions.
- Append-only audit log of admin actions.
- Clear labelling of every simulated flow, so no user or investor mistakes the demo for a regulated service.

## What the demo does not do

- No real identity verification, no BVN or NIN check, no sanctions screening.
- No real AML monitoring or reporting.
- No real customer funds, deposits or custody.
- No real card issuance.

## Pre-launch checklist

1. Company registered, directors and shareholders confirmed fit and proper.
2. Partner bank or BaaS agreement signed, licence verified.
3. Payment provider onboarded under the company name.
4. KYC provider onboarded, verification rules agreed.
5. Privacy notice, terms of service and complaints process published.
6. Data protection impact assessment completed.
7. Reconciliation process running daily.
8. Incident response and breach notification plan in place.
9. Independent security review completed.
10. Legal review of all customer-facing copy, fees and disclosures.
