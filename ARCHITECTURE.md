# Architecture

Next.js App Router + React + TypeScript, Tailwind CSS, Lucide icons. Deployable on Vercel with no environment variables for demo. Browser localStorage stores marketplace records, demo accounts with salted PIN digests, and session identity. Account IDs scope saved quests, applications and owner listings.

src/app: UI and global styles
src/lib/markets.ts: explicit ISO country/currency, IANA time zone, location and formatting configuration
src/lib/demo.ts: fictional seed records, status, crew discovery preference and pocket money calculations
src/lib/supabase.ts: optional client factory, not connected to demo state
supabase/migrations: draft PostgreSQL schema and authorization foundation

## Planned backend
Supabase Auth with email confirmation; profiles bound to auth.uid(). RLS restricts reads. Sensitive workflow writes via reviewed server-side RPCs that verify roles, ownership, market, status and capacity. Store timestamps as UTC; format using listing market time zone. Store monetary amounts as exact integer minor units and currency per market. Never sum across currencies. Use idempotent completion transactions for work record issuance; payments remain independently recorded.

Demo authentication is local-only and not secure; all storage is client-editable. Do not use real passwords or personal details. It is not shared across browsers and its data can be edited by the browser owner. Do not use real user data or claim secure verification. Production requires RLS/RPC tests, server validation and abuse prevention.

## Code Storm proposal alignment (v3)
Local demo clock per market gates completion and early-record attempts. Booking capacity and overlapping time intervals are checked at approval. Withdrawal before start releases capacity. Meeting point is conditionally shown in the Quester log; it is not secured against local browser inspection. Task review and correction states precede completion and export. The new simulation uses a versioned localStorage key and fresh seeds; account storage is retained. Real backend rules must repeat every check transactionally with RLS and private location storage.

Crew preferences are stored by demo account ID, and filters match owner-declared listing values in the selected market. New postings require a declared crew. The v3 localStorage migration preserves applications, clocks and saves; known fictional fixtures receive their seeded compositions, while old custom listings are unspecified. Wallet calculations distinguish received, awaiting and booked potential; currency totals remain market-specific. Responsive layouts use fluid widths, adaptive grids, touch targets and reduced-motion support.

`src/lib/planning.ts` separates pay arithmetic, schedule conflict detection and staffing coverage from presentation. `src/app/quest-tools.tsx` provides calculator, coverage, schedule and passport. Payment receipt is a separate acknowledgement or concern after the owner records payment. Persist only fictional browser state; local cost estimates are not stored. New fixture IDs are inserted during migration without modifying prior work records or custom listings. Existing owner-recorded payments await Quester confirmation.

## Account profiles (local demo)
Each Quester or Quest Owner can edit a role-specific profile under My profile. Profile data persists per account ID in the existing demo state; crew preference remains private to discovery. Questers share their self-described skills, languages, availability and experience with owners reviewing applications. Owner business details and work practices appear on quest cards, and the business name is used for future postings. No real contact details, IDs, documents or verification are collected. Existing listing titles and work history are preserved. Profile data is local to this browser, not secure or synchronized. Production will require explicit field-level sharing permissions and validated profile updates.

## v2 local SQL architecture
Local Node 22+ SQLite API writes normalized entity rows and JSON payload columns transactionally. Browser localStorage is retained as a separate hosted demo mode. No actual SaaS database or real payments. Client demo consent, role switching and account deletion are not substitutes for production server authorization. The local API is intended for single-user loopback access.
