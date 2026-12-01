# Contributing to AURIX

## Honesty rules (read first)

AURIX is a demonstration product, not a live bank. Never claim real banking, real users, real revenue or a licence in code, copy or documentation. Every simulated financial flow must stay clearly labelled simulated.

## How to contribute

1. Fork the repo and create a branch from `main`.
2. Keep changes small and focused. One feature or fix per pull request.
3. Run the demo (`cd demo && python3 -m http.server 8000`) and check your change in a browser before opening a pull request.
4. Describe what you changed, how you tested it, and what is still simulated.

## Style

- No lorem ipsum. Write real copy or leave the surface out.
- Use the brand tokens: violet #7C3AED, accent #A855F7, light #C084FC, near-black #0A0A0F, dark surface #141420.
- Keep the demo honest: demo data is labelled demo, balances come from the ledger, and no balance is ever supplied by the browser.

## Security

Do not commit secrets, API keys or real credentials. Report a vulnerability privately to the founder, not in a public issue.
