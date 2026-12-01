# AURIX - Demo Script (5 minutes)

Use this on an investor call. Everything below works in the demo. Say the word "simulated" out loud at each money step.

## Setup (before the call)

- Open the demo and have the login screen ready.
- Demo customer: `demo@aurix.ng` / `Demo1234!`
- Demo admin: `admin@aurix.ng` / `Admin1234!`
- Starting balance: ₦842,750.00

## Minute 0 to 1: the hook

Sign in as the demo customer. Land on the dashboard and point at three numbers: balance ₦842,750.00, income ₦420,000 this month, expenses ₦290,250. Open the spending donut: Shopping 34%, Transport 28%, Bills 22%, Others 16%. Say: "This is the whole product in one screen. Balance, flow, and where the money went."

## Minute 1 to 2: send money

Go to Transfers. Pick Alex Johnson (@alex_john) from beneficiaries. Send ₦2,500. Review the summary, confirm, and show the receipt with its reference (for example `AUR-261287D101`). Go back to the dashboard and show the balance has dropped by exactly ₦2,500. Say: "Simulated money, real ledger. The balance is computed server-side from immutable entries, and the transfer is idempotent, so a double tap cannot double charge."

## Minute 2 to 3: virtual card

Go to Cards. Show the demo card, clearly labelled DEMO CARD, NOT A REAL CARD. Freeze it, then run the simulated spend and show it decline with "Card is frozen". Unfreeze it and show the spend succeed. Say: "Freeze is not a UI toggle. It blocks the authorisation in the simulated adapter, the same place a real issuer adapter will sit."

## Minute 3 to 4: analytics and transactions

Go to Analytics. Show the six month trend, a budget with progress, and a savings goal. Go to Transactions, search for "Netflix", filter by category, open a transaction and show its receipt. Say: "Every transaction is searchable, categorised and receipted. That is the data a real bank needs for reconciliation and for fraud review."

## Minute 4 to 5: admin and trust

Sign out, sign in as admin (`admin@aurix.ng` / `Admin1234!`). Show the overview: customers, pending KYC, open alerts. Open the KYC queue, approve a pending case with a reason, and show the audit log entry that records who did it and when. Say: "Admin is a separate app with server-side roles. Support cannot approve KYC, the server refuses it. That is the compliance story, and it is already built."

## Close

End with the honest line: "This is a working demo with simulated money. The next step is not more features, it is a registered company, a partner bank and real Paystack payments. That is what the seed funds." Then open docs/ROADMAP.md and walk the phases if they ask.
