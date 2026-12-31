# Side Quest Lagi — Editorial Bento demo
A fictional part-time and paid volunteer gig marketplace for Questers and Bosses. Built with Next.js 15, TypeScript, Tailwind, Lucide and Leaflet. This hosted version uses browser localStorage only. No SQL database, real authentication, actual payments or shared cross-device data is connected.

## Run
Node.js 22 or 24 recommended.
```sh
npm ci
npm run dev
```
Open http://localhost:3000/login. Use Demo Quester or Demo Boss. Sign out before changing accounts. Demo signup requires a fictional email ending in .invalid and an invented password. Do not enter real personal, financial or identity details.

## Judge walkthrough
1. Demo Quester → Open Quests. Filter Brunei or Pakistan; open a listing, tick consent and apply.
2. Sign out and sign in as Demo Boss in the **same browser**. Open Applicants and accept the application, then complete and issue a certificate and simulated payout.
3. Sign out and return as Demo Quester. Check Rewards, including pocket money and application status.
4. Explore limited quests, regional map, profiles and settings. Reset from Settings to restore the demo and timers; this explicitly clears this browser's demo data.
5. Register a synthetic disposable account to test separate sign-in, export and the 30-day deletion/recovery flow.

## Data and architecture
The localStorage state holds fictional users, quests, applications, certificates and payout history. Each browser gets a separate seed and clock. Role checks are for demo UX only, not a real security boundary. The seed has 54 initial available listings (36 open and 18 limited) and four completed listings across nine markets. Four additional listings per market are merged into existing browser data once, without clearing user records. Map tiles require internet. Region options represent first-level divisions with approximate points. English UI, stored language preference. No real payments, no external database, no secrets or paid integrations. Keep all real personal information out.

The prior SQL implementation is preserved in Git history and the separate v3 local installer. A real launch needs server authentication, persistent SQL, row-level authorization, privacy and legal review, payment infrastructure and regional safety policies.

Quester profiles accept only synthetic contact emails (.invalid) and phone numbers (+000). Emergency contacts and demographics are private to the profile UI; Bosses see both names, nickname preference, CV and contact preferences on their applications, with demo contact details after acceptance. Account deletion is simulated locally: sign in within 30 days to restore; after the deadline data is purged the next time the demo is opened or refreshed. Seeded accounts remain protected.
