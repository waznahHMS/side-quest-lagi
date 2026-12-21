-- Draft foundation. Apply only to a new approved project after review.
begin;
create type public.user_role as enum ('quester','owner','admin');
create type public.crew_type as enum ('mixed','all-male','all-female','unspecified');
create type public.crew_preference as enum ('any','mixed','all-male','all-female');
create type public.quest_status as enum ('draft','published','closed');
create type public.application_status as enum ('applied','accepted','declined','active','submitted','completed');
create table public.markets(code char(2) primary key, name text not null, currency char(3) not null, timezone text not null, unique(code,currency));
insert into public.markets values ('BN','Brunei','BND','Asia/Brunei'),('PK','Pakistan','PKR','Asia/Karachi'),('BD','Bangladesh','BDT','Asia/Dhaka'),('IN','India','INR','Asia/Kolkata');
create table public.profiles(id uuid primary key references auth.users(id) on delete cascade, role public.user_role not null, display_name text not null, market char(2) references public.markets(code), created_at timestamptz not null default now());
create table public.owner_profiles(id uuid primary key references public.profiles(id) on delete cascade, business_name text not null, website text);
create table public.quester_profiles(id uuid primary key references public.profiles(id) on delete cascade, skills text[] not null default '{}', availability text, portfolio_url text, crew_preference public.crew_preference not null default 'any');
create table public.quests(id uuid primary key default gen_random_uuid(), owner_id uuid not null references public.owner_profiles(id), market char(2) not null, currency char(3) not null, title text not null, description text not null, category text not null, location text not null, skills text[] not null default '{}', total_minor bigint not null check(total_minor>0), estimated_hours numeric not null check(estimated_hours>0), slots integer not null check(slots>0), work_at timestamptz, apply_by timestamptz, crew_type public.crew_type not null default 'unspecified', work_conditions text, status public.quest_status not null default 'draft', created_at timestamptz not null default now(), foreign key(market,currency) references public.markets(code,currency));
create table public.applications(id uuid primary key default gen_random_uuid(), quest_id uuid not null references public.quests(id), quester_id uuid not null references public.quester_profiles(id), status public.application_status not null default 'applied', created_at timestamptz not null default now(), unique(quest_id,quester_id));
create table public.quest_assignments(id uuid primary key default gen_random_uuid(), application_id uuid not null unique references public.applications(id), status public.application_status not null default 'accepted', evidence_ref text, submitted_at timestamptz, completed_at timestamptz);
create table public.certificates(id uuid primary key default gen_random_uuid(), assignment_id uuid not null unique references public.quest_assignments(id), reference text not null unique, issued_at timestamptz not null default now());
create table public.payment_records(id uuid primary key default gen_random_uuid(), assignment_id uuid not null unique references public.quest_assignments(id), amount_minor bigint not null check(amount_minor>0), currency char(3) not null, status text not null check(status in ('pending','recorded','confirmed','disputed')), recorded_at timestamptz, confirmed_at timestamptz, concern_note text);
create table public.reports(id uuid primary key default gen_random_uuid(), reporter_id uuid not null references public.profiles(id), quest_id uuid references public.quests(id), reason text not null, created_at timestamptz default now());
create index quests_market_status_idx on public.quests(market,status);
create index applications_quester_idx on public.applications(quester_id);
do $$ declare t text; begin foreach t in array array['markets','profiles','owner_profiles','quester_profiles','quests','applications','quest_assignments','certificates','payment_records','reports'] loop execute format('alter table public.%I enable row level security',t); execute format('revoke all on public.%I from anon, authenticated',t); execute format('grant select on public.%I to authenticated',t); end loop; end $$;
create policy markets_read on public.markets for select to authenticated using(true);
create policy own_profile on public.profiles for select to authenticated using(id=auth.uid());
create policy own_owner_profile on public.owner_profiles for select to authenticated using(id=auth.uid());
create policy own_quester_profile on public.quester_profiles for select to authenticated using(id=auth.uid());
create policy quest_read on public.quests for select to authenticated using(status='published' or owner_id=auth.uid());
create policy application_read on public.applications for select to authenticated using(quester_id=auth.uid() or exists(select 1 from public.quests q where q.id=quest_id and q.owner_id=auth.uid()));
create policy assignment_read on public.quest_assignments for select to authenticated using(exists(select 1 from public.applications a where a.id=application_id));
create policy certificate_read on public.certificates for select to authenticated using(exists(select 1 from public.quest_assignments s where s.id=assignment_id));
create policy payment_read on public.payment_records for select to authenticated using(exists(select 1 from public.quest_assignments s where s.id=assignment_id));
create policy report_read on public.reports for select to authenticated using(reporter_id=auth.uid());
-- Crew metadata describes the expected work setting; preferences are private discovery filters, never applicant gender or automatic eligibility rules.
-- All client writes deliberately denied until reviewed authenticated RPCs enforce workflow invariants.
commit;
