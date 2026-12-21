# Database plan

Supabase/PostgreSQL, migration 0001 is a reviewable foundation only; not yet applied. The browser simulation does not use the DB.

Tables: markets, profiles, owner_profiles, quester_profiles, quests, applications, quest_assignments, xp_transactions, certificates, payment_records, reports. Market records map currency and time zone. Amounts stored in minor currency units; one currency per listing. Assignment and application rows use foreign keys and unique applicant/listing pairs. XP and certificate per assignment are unique.

## Security posture
RLS enabled on all tables. Authenticated users can read their own profiles and related applications/assignments. Published listings and markets can be read by authenticated users. Most writes are intentionally denied until authenticated RPCs and role management are implemented. No service-role key belongs in client code. Admins are provisioned through trusted operations, never client self-selection. Owner/Quester account registration and application approval must enforce market, role and capacity constraints in transactions.

## Workflow
applied -> accepted or declined -> active -> submitted -> completed. Payment status independent. Before production: validate policies using two owners, two questers and cross-market access, check duplicate completion, test concurrent acceptance capacity, implement private evidence storage and review local employment rules.

To provision later, create an approved free Supabase project, review and apply the migration using the SQL editor or Supabase CLI, set project URL and publishable key in .env.local and Vercel; then implement authenticated RPCs and replace demo repository adapters. Do not run migration against any existing unrelated project.
