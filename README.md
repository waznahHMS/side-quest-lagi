# Side Quest Lagi v2 · Modern Quest Board
Gamified short-term paid work and paid-volunteer marketplace. Fictional prototype, not a production employment or payment service.

## Run locally
Requires Node.js 22.13+ (Node 24 recommended).
```sh
npm install
npm run dev
```
Open http://127.0.0.1:3000. The local-only API initializes `.sql-data/side-quest-lagi.sqlite` on first run with nine-market fixtures, dummy accounts and completed/incoming applications. Local SQL is the source of truth; browser snapshots provide a fallback. No external account or API key. For production build: npm run build && npm start. Hosted Vercel uses browser localStorage because ephemeral serverless disks cannot safely persist SQLite; no database or paid service is provisioned. 
Use quick Quester View or Boss View. Demo usernames quester / owner; PIN 1234. Use only fictional names and DEMO- account numbers. 
## Pages
/quests, /map, /rewards, /profile, /settings, /applications, /saved. Regional filters, role switch, three-step onboarding and posting, unchecked consent, urgent timers, schedule conflicts, work-record agreement and separate receipt confirmation, certificate cards, file previews, export and demo deletion. Map uses approximate city-center pins in an offline schematic; no map tiles or live GPS. Languages/timezones stored as preferences; English UI and listing-market clock remain authoritative. Region options use principal administrative divisions, not every subdistrict. 
## SQL
database/schema.sql and database/seed.sql; runtime seed source src/lib/demo.ts. Local API is loopback-only and demo-only; no secure auth/RLS, no concurrent multi-user support, no real banking. Supabase migrations remain draft future production path. Legal copy is draft only. 
## Deployment
Existing GitHub and Vercel project. No secrets, real personal data, paid services or contest submission.

The refreshed seed contains 99 quests, 54 applications, 27 agreed records, nine submitted work items for immediate Boss review and preloaded fictional bank preferences. Limited timers use a browser-persisted simulation anchor. Reset demo restarts the fictional clock without deleting saved profiles/preferences.
