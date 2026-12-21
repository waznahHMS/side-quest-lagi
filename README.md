# Side Quest Lagi
**Spare days. Paid Quests.** | Code Storm Hackathon 2026 — Future of Work and Entrepreneurship

Brunei-first micro-employment marketplace for paid shifts or assignments lasting up to seven days. Additional South Asian demo markets: Pakistan, Bangladesh and India. All listings, accounts, observations and amounts are fictional. The current Next.js implementation is a client-side hackathon simulator, not a production hiring platform.

## Run
Node.js 20.9+; npm install, npm run dev. npm run build and npm run typecheck for verification.
Live demo: https://side-quest-lagi-demo.vercel.app/

## Judge walkthrough
1. Pick Brunei and log in as `quester` (PIN 1234) or click Quester. Market crew, Gadong, BND 45, Saturday 9–4, two extra positions, one already booked.
2. Apply; sign out and enter Quest Owner to approve. The opening count reaches zero. Before the shift starts, sign in as Quester and withdraw. Reopen the listing without another post.
3. Create a second Quester account or sign in with the optional test account `replacement` and apply; Owner approves. Replacement confirms participation and receives fictional meeting point. Owner can test issuing a record early or to the withdrawn applicant; both are blocked.
4. In Owner Applicants select Advance demo clock to shift end for the replacement. Replacement submits completion. Owner selects observed tasks and writes a specific observation.
5. Quester requests correction if needed; Owner revises and sends again. Quester accepts. Only then does the printable HTML work record becomes available. The amount is awaiting payment until the Owner records payment and Quester confirms receipt; only then it appears as pocket money received.
6. Try overlapping listings: an owner cannot approve a worker already booked for an overlapping shift. Switch market for Pakistan (PKR) and repeat independently.

The sign-in screen offers exactly two role shortcuts: Quester and Quest Owner (handles `quester` and `owner`, PIN 1234). Optional maintainer-test Quester accounts `replacement` and `booked` use the same disposable PIN, and are not exposed as separate roles. Data, demo sessions and PIN digests persist only in the same browser. Reset demo restores seeded listings and booking. v3 uses new demo records, retaining separately stored accounts; older v2 records are not overwritten.
## Documentation
[Product](PRODUCT.md) · [Brand](BRAND.md) · [Architecture](ARCHITECTURE.md) · [Database](DATABASE.md) · [Roadmap](ROADMAP.md) · [Market positioning](MARKET.md)

## Deployment
Vercel Hobby demo, no secrets or paid integrations. Supabase schema is draft and not applied; production server-side checks, identity, labor eligibility and dispute mechanisms are future work.

## Crew preferences and pocket money
Owners select the expected work crew (mixed, all-male or all-female) when posting. Questers set their own discovery filter; any crew is available by default. This is a stated work-environment preference, not inferred gender or automated applicant eligibility. The listing identifies the owner-declared composition. Older custom listings show Crew not specified until reposted. Pocket money received only includes completed, agreed, owner-recorded and Quester-confirmed assignments in the selected currency. Booked potential, awaiting owner payment and awaiting receipt confirmation are tracked separately. Demo accounts can switch via sign-out and sign-in without resetting progress.

The field-guide design uses original generated outdoor imagery, warm Guild & Co. colors and a responsive quest trail. See BRAND.md for design rationale and references.

## Product differentiators
- Get a quick comparison using total pay, pay per scheduled hour, sort and minimum-pay filters. Each listing includes a private take-home calculator using your entered travel and other costs and travel time.
- An upcoming schedule and pre-application clash warning avoid conflicts; owner approval still enforces overlap checks.
- Owner crew coverage displays booked/open extra positions, pending applications, full extra-crew budget and committed compensation.
- Work passport compiles only agreed work records into a downloadable fictional HTML portfolio. Scheduled hours are not verified timesheets.
- Payment receipt confirmation is explicit. A worker can raise a concern, the owner can re-record the fictional payment and the worker confirms receipt. Existing owner-recorded payments require confirmation, not automatic credit. No funds actually move.
- Six varied fictional listings per market include owner-declared conditions and different dates. Previously saved demo state receives missing fixture listings while existing applications, bookings and custom quests are preserved.

## Account profiles (local demo)
Each Quester or Quest Owner can edit a role-specific profile under My profile. Profile data persists per account ID in the existing demo state; crew preference remains private to discovery. Questers share their self-described skills, languages, availability and experience with owners reviewing applications. Owner business details and work practices appear on quest cards, and the business name is used for future postings. No real contact details, IDs, documents or verification are collected. Existing listing titles and work history are preserved. Profile data is local to this browser, not secure or synchronized. Production will require explicit field-level sharing permissions and validated profile updates.

Navigation: role-specific floating bottom dock with keyboard-accessible labels, safe-area spacing, responsive layout and reduced-motion-aware transitions.
