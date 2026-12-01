# AURIX

**Smarter. Safer. More Powerful.**

AURIX is a next generation digital banking platform for Nigeria and Africa: accounts, instant transfers, virtual cards, financial intelligence and KYC, in one premium product. This repository is the investor-ready home of the working demo.

> **Status: working demo, not a live bank.** AURIX is a fictional demonstration product. No real money moves, no deposits are held, no cards are issued and no banking licence is held. Every financial flow in the demo is clearly labelled simulated. See [docs/SECURITY.md](docs/SECURITY.md) and [docs/COMPLIANCE.md](docs/COMPLIANCE.md).

## The problem

Banking in Nigeria is fragmented. Customers juggle separate apps for transfers, cards, savings and support. Small businesses and individuals pay high friction, not just high fees, to move money, prove identity and understand where their money goes.

## The product

AURIX brings it together in one place:

- **Public site.** Premium marketing site with an interactive demo card, product showcase, security story, pricing and FAQ.
- **Customer app.** Dashboard, accounts, transfers with receipts, virtual cards with freeze and spending limits, analytics with budgets and savings goals, searchable transactions, notifications, settings and KYC.
- **Admin app.** Metrics, customer management, transaction monitoring, KYC review, fraud and risk alerts, account restrictions, role based access and an append-only audit log.

![AURIX visual reference board](docs/assets/visual-reference-board.png)

*Concept board from the design phase. The live demo is the product, this board is the mood.*

## Live demo

The fastest way to evaluate AURIX is to use it. A hosted interactive demo exists alongside this repo (ask the founder for the link), and a runnable static demo ships in this repo under `demo/`.

**Demo customer**

- Email: `demo@aurix.ng`
- Password: `Demo1234!`
- Starting balance: ₦842,750.00 (demo data)

**Demo admin (Super Administrator)**

- Email: `admin@aurix.ng`
- Password: `Admin1234!`

These are demo-only credentials. They unlock demo data only and must never be used with real money or real personal information.

Try this in five minutes: sign in, send ₦2,500 to a beneficiary and check the receipt reference, freeze the virtual card and watch a simulated spend decline, then sign in as admin and approve a pending KYC case. The full script is in [docs/DEMO.md](docs/DEMO.md).

## Tech stack

- Next.js, React, TypeScript and Tailwind CSS (hosted demo)
- Append-only ledger, server-side balance calculation, idempotency keys
- Role based access control: Super Admin, Operations Admin, Compliance Officer, Customer Support
- Simulated provider adapters for payments, cards and KYC, ready to swap for real providers
- Static demo in `demo/`: plain HTML, CSS and JavaScript, no build step, no keys

## Simulated vs real

| Area | Demo status |
| --- | --- |
| Transfers, top-ups, card spends | Simulated, ledger-backed, no real money |
| Virtual cards | Demo cards only, labelled as such, no issuer |
| KYC | Simulated submission and review, masked references |
| Balances | Computed server-side from ledger entries, never from the browser |
| Currency | NGN first, USD is display only at a labelled demo rate |

Real launch requires a registered company, a licensed partner bank or BaaS provider, a real payment provider and a real KYC provider. The cheapest real path is documented in [docs/ROADMAP.md](docs/ROADMAP.md).

## Funding ask (DRAFT)

> **DRAFT for the founder to confirm. Do not treat this as a final term.**

- **Seed ask: $250,000**
- Use of funds: 40% product and engineering, 25% licensing, compliance and partner onboarding, 20% growth and customer acquisition, 15% operations and runway buffer.
- Milestones the seed funds: CAC registration and partner bank onboarding, real Paystack payments live, KYC provider live, BaaS pilot with real customers under partner licence.

See [docs/PITCH.md](docs/PITCH.md) for the full pitch.

## How to run the demo

```bash
cd demo
python3 -m http.server 8000
# open http://localhost:8000
```

Sign in with the demo customer credentials above. State is in memory and resets on reload, which is intentional for a demo.

## Documentation

- [Pitch](docs/PITCH.md) - one page investor pitch
- [Architecture](docs/ARCHITECTURE.md) - ledger, auth, RBAC, KYC, data model, API surface
- [Roadmap](docs/ROADMAP.md) - phased path from demo to real
- [Security](docs/SECURITY.md) - what is simulated, what is protected
- [Compliance](docs/COMPLIANCE.md) - what real launch requires
- [Demo script](docs/DEMO.md) - five minute investor walkthrough

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Please read the honesty rules first: never claim real banking, real users, real revenue or a licence.

## Licence

MIT. See [LICENSE](LICENSE).
