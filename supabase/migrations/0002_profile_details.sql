-- Draft only. No database provisioned or migration applied.
begin;
alter table public.profiles add column area text, add column bio text, add column contact_preference text check(contact_preference in ('in-app','email','phone'));
alter table public.quester_profiles add column languages text, add column experience_summary text;
alter table public.owner_profiles add column industry text, add column team_size text, add column workplace_practices text;
-- Existing owner-only profile SELECT policies remain. Before launch, expose
-- narrowly scoped profile summaries through reviewed authorization-aware RPCs.
-- Never expose private crew preferences or contact details to other accounts.
commit;
