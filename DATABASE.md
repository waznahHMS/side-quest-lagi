# Database plan

Supabase/PostgreSQL, migration 0001 is a reviewable foundation only; not yet applied. The browser simulation does not use the DB.

Tables: markets, profiles, owner_profiles, quester_profiles, quests, applications, quest_assignments, certificates, payment_records, reports. Market records map currency and time zone. Amounts stored in minor currency units; one currency per listing. Assignment and application rows use foreign keys and unique applicant/listing pairs. Certificate and payment record per assignment are unique. Owner-declared crew composition on quests and a private crew discovery preference on quester profiles use constrained values. No personal gender data is collected or used for applicant selection.

## Security posture
RLS enabled on all tables. Authenticated users can read their own profiles and related applications/assignments. Published listings and markets can be read by authenticated users. Most writes are intentionally denied until authenticated RPCs and role management are implemented. No service-role key belongs in client code. Admins are provisioned through trusted operations, never client self-selection. Owner/Quester account registration and application approval must enforce market, role and capacity constraints in transactions.

## Workflow
applied -> accepted or declined -> active -> submitted -> completed. Payment status independent. Before production: validate policies using two owners, two questers and cross-market access, check duplicate completion, test concurrent acceptance capacity, implement private evidence storage and review local employment rules.

To provision later, create an approved free Supabase project, review and apply the migration using the SQL editor or Supabase CLI, set project URL and publishable key in .env.local and Vercel; then implement authenticated RPCs and replace demo repository adapters. Do not run migration against any existing unrelated project.

## v3 additional schema requirements (not yet migrated)
Quest start/end, max seven-day duration, public area, private meeting point, permanent staffing, extra slots, pay terms, lifting kg, task checklist; withdrawal timestamp; record/task observations and correction/acceptance status. Server must check verified booking, shift end, owner ownership, capacity and overlap in atomic transactions. Store meeting point separately with booked-worker-only reads. The existing migration includes the draft crew metadata but remains an incomplete, unapplied backend foundation. Production use needs a review of employment law and inclusive practices before exposing crew-composition features.
### Further draft fields
Owner-declared work conditions, recorded/confirmed/disputed payment state, worker concern notes and receipt timestamp. A real backend must independently verify payment events, permissions and audit history; no escrow or payment processing in this prototype. Work Passport is a derived view of accepted work records, not a separate source of certification. Cost estimates remain local and are never shared with employers.

## Account profiles (local demo)
Each Quester or Quest Owner can edit a role-specific profile under My profile. Profile data persists per account ID in the existing demo state; crew preference remains private to discovery. Questers share their self-described skills, languages, availability and experience with owners reviewing applications. Owner business details and work practices appear on quest cards, and the business name is used for future postings. No real contact details, IDs, documents or verification are collected. Existing listing titles and work history are preserved. Profile data is local to this browser, not secure or synchronized. Production will require explicit field-level sharing permissions and validated profile updates.

## v2 local SQLite
`database/schema.sql` defines account, quest, application, profile, preferences, work-record, payout and metadata tables. `src/app/api/demo-state/route.ts` uses Node SQLite and atomic transactions. Runtime seeds `initialState()` and uses exact minor units; hosted preview is browser-only. Local-only snapshot endpoint is not a production API; no real information should be entered. A hosted database requires approved provisioning, secure authentication and tested authorization.
