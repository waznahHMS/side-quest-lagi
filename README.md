# Side Quest Lagi
**Spare days. Paid Quests.** | Code Storm Hackathon 2026 — Future of Work and Entrepreneurship

Brunei-first micro-employment marketplace for paid shifts or assignments lasting up to seven days. Additional South Asian demo markets: Pakistan, Bangladesh and India. All listings, accounts, observations and amounts are fictional. The current Next.js implementation is a client-side hackathon simulator, not a production hiring platform.

## Run
Node.js 20.9+; npm install, npm run dev. npm run build and npm run typecheck for verification.
Live demo: https://side-quest-lagi-demo.vercel.app/

## Judge walkthrough
1. Pick Brunei and log in as `quester` (PIN 1234) or click Demo Quester. Market crew, Gadong, BND 45, Saturday 9–4, two extra positions, one already booked.
2. Apply; sign out and enter Demo Owner to approve. The opening count reaches zero. Before the shift starts, sign in as Quester and withdraw. Reopen the listing without another post.
3. Enter Demo Replacement and apply; Owner approves. Replacement confirms participation and receives fictional meeting point. Owner can test issuing a record early or to the withdrawn applicant; both are blocked.
4. In Owner Applicants select Advance demo clock to shift end for the replacement. Replacement submits completion. Owner selects observed tasks and writes a specific observation.
5. Quester requests correction if needed; Owner revises and sends again. Quester accepts. Only then does the printable HTML work record and XP become available. Payment status is separate.
6. Try overlapping listings: an owner cannot approve a worker already booked for an overlapping shift. Switch market for Pakistan (PKR) and repeat independently.

All four preset accounts (quester, replacement, booked and owner) use PIN 1234. Data, demo sessions and PIN digests persist only in the same browser. Reset demo restores seeded listings and booking. v3 uses new demo records, retaining separately stored accounts; older v2 records are not overwritten.
## Documentation
[Product](PRODUCT.md) · [Brand](BRAND.md) · [Architecture](ARCHITECTURE.md) · [Database](DATABASE.md) · [Roadmap](ROADMAP.md)

## Deployment
Vercel Hobby demo, no secrets or paid integrations. Supabase schema is draft and not applied; production server-side checks, identity, labor eligibility and dispute mechanisms are future work.

## Guided demo lab
Use the scenario selector on sign-in or open **Guided demo lab** in either dashboard. Ten checkpoints cover discovery, final-slot approval, withdrawal, overlap rejection, replacement, completion, observation, review, correction and agreed work record. Switch demo roles without resetting progress. Loading a checkpoint resets seeded listings/applications/saves in the selected market and rewinds or advances its simulation clock; custom listings remain. Reset demo clears all fictional market data. The two product roles are Quester and Quest Owner; replacement and booked worker are fictional Quester personas. No real payments, authentication or accredited certificates.

The field-guide design uses original generated outdoor imagery, warm Guild & Co. colors and a responsive quest trail. See BRAND.md for design rationale and references.
