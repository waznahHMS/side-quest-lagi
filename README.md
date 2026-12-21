# Side Quest Lagi (SQL)

A localized micro-employment marketplace demo for Brunei and South Asia. Quest Owners post assignments, Questers apply and earn XP after simulated verified completion. Pakistan is the primary South Asian demo; Bangladesh and India are additional simulated markets.

## Quick start

Requires Node.js 20.9+ and npm.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Sign in with a preconfigured account (quester / 1234 or owner / 1234), or register a fictional username and demo PIN. Switch market after sign-in. All records are fictional and stored in this browser only. There are no real payments, secure accounts, job listings or verification.

```sh
npm run typecheck
npm run build
```

## Demo walkthrough

Select a market, apply for a listing as Quester, sign out and sign in as owner and open Applicants, approve, sign out and sign in as quester > Quest log and confirm then submit completion. Owner verifies completion and separately records payment; Quester downloads a demo certificate. Refresh to verify persistence. Switch markets to check independent totals. Reset demo clears all simulated records.

## Deployment

Import this repository into Vercel with the Next.js preset; no environment variables are needed for the demo. Confirm free-plan eligibility before deploying; do not enable paid integrations. For future Supabase integration see DATABASE.md and .env.example. The schema is a draft, not applied or verified against a live database.

## Documentation

- [Product](PRODUCT.md)
- [Brand](BRAND.md)
- [Architecture](ARCHITECTURE.md)
- [Database](DATABASE.md)
- [Roadmap](ROADMAP.md)

Code Storm Hackathon 2026 prototype. BN/BND, PK/PKR, BD/BDT and IN/INR markets are isolated; there is no currency conversion. Rates are illustrative, not wage guidance. Build and runtime testing remain pending.
