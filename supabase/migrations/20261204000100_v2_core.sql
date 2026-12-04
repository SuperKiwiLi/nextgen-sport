begin;

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  created_at timestamptz not null default now()
);

create table public.organization_memberships (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id),
  user_id uuid not null references auth.users(id),
  role text not null check (role in ('org_admin', 'coach', 'staff')),
  status text not null default 'pending' check (status in ('pending', 'active', 'revoked')),
  created_at timestamptz not null default now(),
  unique (organization_id, user_id)
);

create table public.athlete_profiles (
  id uuid primary key default gen_random_uuid(),
  guardian_owner_user_id uuid not null references auth.users(id),
  display_label text check (display_label is null or char_length(display_label) <= 60),
  age_band smallint not null check (age_band between 13 and 18),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.guardian_links (
  id uuid primary key default gen_random_uuid(),
  athlete_profile_id uuid not null references public.athlete_profiles(id),
  guardian_user_id uuid not null references auth.users(id),
  relationship text not null check (relationship in ('parent', 'legal_guardian', 'other_verified')),
  status text not null default 'pending' check (status in ('pending', 'verified', 'revoked')),
  verified_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  unique (athlete_profile_id, guardian_user_id),
  check (status <> 'verified' or verified_at is not null),
  check ((status = 'revoked') = (revoked_at is not null))
);

create table public.consent_records (
  id uuid primary key default gen_random_uuid(),
  athlete_profile_id uuid not null references public.athlete_profiles(id),
  guardian_user_id uuid not null references auth.users(id),
  purpose text not null check (purpose in ('profile_storage', 'assessment_storage', 'coach_sharing', 'institution_sharing')),
  policy_version text not null check (char_length(policy_version) between 1 and 40),
  granted_at timestamptz not null,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  check (revoked_at is null or revoked_at >= granted_at)
);

create table public.assessments (
  id uuid primary key default gen_random_uuid(),
  athlete_profile_id uuid not null references public.athlete_profiles(id),
  created_by_user_id uuid not null references auth.users(id),
  sport text not null check (sport in ('basketball', 'football', 'tennis', 'golf', 'swimming', 'athletics', 'volleyball')),
  protocol_version text not null check (char_length(protocol_version) between 1 and 40),
  test_setup_same_as_previous boolean not null default false,
  assessed_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table public.measurements (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments(id),
  metric_key text not null check (metric_key in ('height_cm', 'wingspan_cm', 'standing_jump_cm', 'sprint_20m_seconds', 'shuttle_5_10_5_seconds', 'body_mass_kg', 'muscle_mass_kg', 'grip_kg')),
  value numeric(9, 3) not null check (value >= 0),
  unit text not null check (unit in ('cm', 'seconds', 'kg')),
  provenance text not null check (provenance in ('athlete_or_guardian_measured', 'coach_supervised_measurement', 'qualified_professional_measurement', 'unspecified')),
  protocol_note text check (protocol_note is null or char_length(protocol_note) <= 240),
  measured_at timestamptz not null,
  created_at timestamptz not null default now(),
  unique (assessment_id, metric_key)
);

create table public.coach_observations (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments(id),
  skill_key text not null check (skill_key in ('ball_control', 'shooting_movement', 'game_awareness_teamwork')),
  rating text not null check (rating in ('developing', 'consistent')),
  provenance text not null default 'family_reported_coach_observation'
    check (provenance in ('family_reported_coach_observation', 'coach_entered_unverified')),
  recorded_by_user_id uuid not null references auth.users(id),
  observed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (assessment_id, skill_key)
);

create table public.athlete_goals (
  id uuid primary key default gen_random_uuid(),
  athlete_profile_id uuid not null references public.athlete_profiles(id),
  created_by_user_id uuid not null references auth.users(id),
  category text not null check (category in ('skills', 'fitness', 'study')),
  description text not null check (char_length(description) between 1 and 240),
  target_date date,
  status text not null default 'active' check (status in ('active', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

create table public.career_plans (
  id uuid primary key default gen_random_uuid(),
  athlete_profile_id uuid not null references public.athlete_profiles(id),
  created_by_user_id uuid not null references auth.users(id),
  target_regions text[] not null default '{}',
  study_stage text check (study_stage in ('secondary', 'transition', 'university')),
  summary text check (summary is null or char_length(summary) <= 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.athlete_access_grants (
  id uuid primary key default gen_random_uuid(),
  athlete_profile_id uuid not null references public.athlete_profiles(id),
  organization_id uuid not null references public.organizations(id),
  grantee_user_id uuid not null references auth.users(id),
  granted_by_guardian_user_id uuid not null references auth.users(id),
  scopes text[] not null check (
    cardinality(scopes) > 0 and
    scopes <@ array['profile:read', 'assessment:read', 'goal:read', 'career_plan:read']::text[]
  ),
  granted_at timestamptz not null,
  expires_at timestamptz not null,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  check (expires_at > granted_at),
  check (revoked_at is null or revoked_at >= granted_at)
);

create table public.organization_resources (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id),
  title text not null check (char_length(title) between 1 and 160),
  resource_type text not null check (resource_type in ('institution', 'program', 'guidance')),
  content jsonb not null default '{}'::jsonb,
  published_at timestamptz,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.data_subject_requests (
  id uuid primary key default gen_random_uuid(),
  athlete_profile_id uuid not null references public.athlete_profiles(id),
  requester_user_id uuid not null references auth.users(id),
  request_type text not null check (request_type in ('export', 'deletion')),
  status text not null default 'received' check (status in ('received', 'processing', 'completed', 'rejected')),
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create table public.audit_events (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id),
  athlete_profile_id uuid references public.athlete_profiles(id),
  actor_user_id uuid references auth.users(id),
  event_type text not null check (char_length(event_type) between 1 and 80),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index guardian_links_guardian_status_idx
  on public.guardian_links (guardian_user_id, status, athlete_profile_id);
create unique index consent_records_one_active_idx
  on public.consent_records (athlete_profile_id, guardian_user_id, purpose)
  where revoked_at is null;
create index assessments_athlete_date_idx
  on public.assessments (athlete_profile_id, assessed_at desc);
create index measurements_assessment_idx
  on public.measurements (assessment_id, metric_key);
create index coach_observations_assessment_idx
  on public.coach_observations (assessment_id, skill_key);
create index organization_memberships_user_idx
  on public.organization_memberships (user_id, organization_id, status);
create index athlete_access_grants_grantee_idx
  on public.athlete_access_grants (grantee_user_id, organization_id, athlete_profile_id)
  where revoked_at is null;

create or replace function public.is_guardian_for(p_athlete_profile_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.guardian_links gl
    where gl.athlete_profile_id = p_athlete_profile_id
      and gl.guardian_user_id = (select auth.uid())
      and gl.status = 'verified'
      and gl.verified_at is not null
      and gl.revoked_at is null
  );
$$;

create or replace function public.is_active_org_member(p_organization_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.organization_memberships om
    where om.organization_id = p_organization_id
      and om.user_id = (select auth.uid())
      and om.status = 'active'
  );
$$;

create or replace function public.can_access_athlete(p_athlete_profile_id uuid, p_scope text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.is_guardian_for(p_athlete_profile_id)
    or exists (
      select 1
      from public.athlete_access_grants ag
      join public.organization_memberships om
        on om.organization_id = ag.organization_id
       and om.user_id = (select auth.uid())
       and om.role = 'coach'
       and om.status = 'active'
      join public.guardian_links gl
        on gl.athlete_profile_id = ag.athlete_profile_id
       and gl.guardian_user_id = ag.granted_by_guardian_user_id
       and gl.status = 'verified'
       and gl.revoked_at is null
      join public.consent_records cr
        on cr.athlete_profile_id = ag.athlete_profile_id
       and cr.guardian_user_id = gl.guardian_user_id
       and cr.purpose = 'coach_sharing'
       and cr.revoked_at is null
       and cr.granted_at <= pg_catalog.now()
      where ag.athlete_profile_id = p_athlete_profile_id
        and ag.grantee_user_id = (select auth.uid())
        and p_scope = any(ag.scopes)
        and ag.revoked_at is null
        and ag.granted_at <= pg_catalog.now()
        and ag.expires_at > pg_catalog.now()
    );
$$;

revoke all on function public.is_guardian_for(uuid) from public, anon;
revoke all on function public.is_active_org_member(uuid) from public, anon;
revoke all on function public.can_access_athlete(uuid, text) from public, anon;
grant execute on function public.is_guardian_for(uuid) to authenticated;
grant execute on function public.is_active_org_member(uuid) to authenticated;
grant execute on function public.can_access_athlete(uuid, text) to authenticated;

alter table public.organizations enable row level security;
alter table public.organization_memberships enable row level security;
alter table public.athlete_profiles enable row level security;
alter table public.guardian_links enable row level security;
alter table public.consent_records enable row level security;
alter table public.assessments enable row level security;
alter table public.measurements enable row level security;
alter table public.coach_observations enable row level security;
alter table public.athlete_goals enable row level security;
alter table public.career_plans enable row level security;
alter table public.athlete_access_grants enable row level security;
alter table public.organization_resources enable row level security;
alter table public.data_subject_requests enable row level security;
alter table public.audit_events enable row level security;

create policy organizations_member_read
  on public.organizations for select to authenticated
  using (public.is_active_org_member(id));
create policy memberships_self_read
  on public.organization_memberships for select to authenticated
  using (user_id = (select auth.uid()));
create policy athlete_profiles_scoped_read
  on public.athlete_profiles for select to authenticated
  using (public.can_access_athlete(id, 'profile:read'));
create policy guardian_links_self_read
  on public.guardian_links for select to authenticated
  using (guardian_user_id = (select auth.uid()));
create policy consent_records_guardian_read
  on public.consent_records for select to authenticated
  using (guardian_user_id = (select auth.uid()) and public.is_guardian_for(athlete_profile_id));
create policy assessments_scoped_read
  on public.assessments for select to authenticated
  using (public.can_access_athlete(athlete_profile_id, 'assessment:read'));
create policy measurements_scoped_read
  on public.measurements for select to authenticated
  using (
    exists (
      select 1 from public.assessments a
      where a.id = assessment_id
        and public.can_access_athlete(a.athlete_profile_id, 'assessment:read')
    )
  );
create policy coach_observations_scoped_read
  on public.coach_observations for select to authenticated
  using (
    exists (
      select 1 from public.assessments a
      where a.id = assessment_id
        and public.can_access_athlete(a.athlete_profile_id, 'assessment:read')
    )
  );
create policy athlete_goals_scoped_read
  on public.athlete_goals for select to authenticated
  using (public.can_access_athlete(athlete_profile_id, 'goal:read'));
create policy career_plans_scoped_read
  on public.career_plans for select to authenticated
  using (public.can_access_athlete(athlete_profile_id, 'career_plan:read'));
create policy access_grants_participant_read
  on public.athlete_access_grants for select to authenticated
  using (
    granted_by_guardian_user_id = (select auth.uid())
    or grantee_user_id = (select auth.uid())
  );
create policy organization_resources_member_read
  on public.organization_resources for select to authenticated
  using (public.is_active_org_member(organization_id));
create policy data_subject_requests_requester_read
  on public.data_subject_requests for select to authenticated
  using (requester_user_id = (select auth.uid()));

revoke all on table
  public.organizations,
  public.organization_memberships,
  public.athlete_profiles,
  public.guardian_links,
  public.consent_records,
  public.assessments,
  public.measurements,
  public.coach_observations,
  public.athlete_goals,
  public.career_plans,
  public.athlete_access_grants,
  public.organization_resources,
  public.data_subject_requests,
  public.audit_events
from anon, authenticated;
grant select on
  public.organizations,
  public.organization_memberships,
  public.athlete_profiles,
  public.guardian_links,
  public.consent_records,
  public.assessments,
  public.measurements,
  public.coach_observations,
  public.athlete_goals,
  public.career_plans,
  public.athlete_access_grants,
  public.organization_resources,
  public.data_subject_requests
to authenticated;

comment on table public.athlete_profiles is
  'Private guardian-managed athlete profiles. Create/update/delete are server-controlled; do not collect DOB unless a reviewed requirement demands it.';
comment on table public.measurements is
  'Raw measurements with units and provenance. Derived indicators are not stored as AI predictions or peer rankings.';
comment on table public.coach_observations is
  'Unverified descriptive observations; family-reported values must not be presented as an authenticated coach assessment.';
comment on table public.athlete_access_grants is
  'Guardian-issued, expiring, revocable coach access scoped to one organization, one athlete, and explicit read scopes.';
comment on table public.data_subject_requests is
  'Export/deletion workflow records; fulfillment must run through a trusted server-side process, not direct client table writes.';
comment on table public.audit_events is
  'Server-written access and privacy audit trail. Do not store measurement values or unnecessary minor personal data in metadata.';

commit;
