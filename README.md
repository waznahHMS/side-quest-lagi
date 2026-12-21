# Side Quest Lagi (SQL)

A localized micro-employment marketplace demo for Brunei and Pakistan. Quest Owners post assignments, Questers apply and earn XP after simulated verified completion.

## Quick start

Requires Node.js 20.9+ and npm.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Switch market and role directly in the demo. All records are fictional and stored in this browser only. There are no real payments, accounts, job listings or verification.

```sh
npm run typecheck
npm run build
```

## Deployment

Import this repository into Vercel with the Next.js preset; no environment variables are needed for the demo. Confirm free-plan eligibility before deploying; do not enable paid integrations. For future Supabase integration see DATABASE.md and .env.example. The schema is a draft, not applied or verified against a live database.

## Documentation

- [Product](PRODUCT.md)
- [Brand](BRAND.md)
- [Architecture](ARCHITECTURE.md)
- [Database](DATABASE.md)
- [Roadmap](ROADMAP.md)

Code Storm Hackathon 2026 prototype. Brunei and Pakistan markets are isolated and use BND and PKR respectively. All rates are illustrative, not wage guidance.
