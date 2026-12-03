# Supabase foundation (not connected)

This directory is a reviewed schema scaffold for the NEXTGEN SPORTS V2 backend. It does **not** configure a Supabase project, enable authentication, store frontend data, upload files, or provide a live API. The current GitHub Pages app is a static, session-memory prototype.

## Region and configuration

- The preferred data region is **Asia Pacific**. Choose an available APAC region when creating the Supabase project; this migration cannot choose or change a hosted project's region.
- No project URL or keys are checked in. Do not put a service-role key in the static site or share credentials in chat.
- The frontend does not load a Supabase SDK or call Supabase. Real sign-in, persistence, uploads, exports, and deletion remain unavailable until project configuration, server-side functions, and end-to-end authorization tests exist.

## Schema

Apply `migrations/20261204000100_v2_core.sql` to a new Supabase project after reviewing it with the project owner. It defines:

- Guardian-owned athlete profiles, verified guardian links, versioned purpose-specific consent, and scoped requests for data export/deletion.
- Assessments, raw measurements with units/provenance, descriptive coach observations, athlete goals, and career plans.
- Organizations, memberships, expiring athlete-specific coach grants, organization resources, and server-written audit events.
- Row-level security for reads. Authenticated browser clients receive read grants only; writes and privacy lifecycle operations are intentionally reserved for trusted server-side code.

Coach access requires all of: an active coach membership in the grant's organization, an unexpired and unrevoked grant for that athlete and requested read scope, a verified guardian relationship, and active coach-sharing consent. Organization resources are readable only by members of that organization. A coach role alone never grants access to an athlete.

The schema deliberately avoids storing inferred performance scores. Assessment comparisons should use actual measurements only and require compatible, explicitly confirmed protocols. Coach observations remain unverified descriptions. Do not derive health, recruitment, or admissions conclusions from these fields.

## Required before any live data

Implement and test the server-controlled onboarding and lifecycle before enabling writes:

1. Verify the guardian and the guardian's authority before creating a minor profile, link, or consent record. Keep children from self-registering or becoming publicly discoverable.
2. Keep membership, guardian-link, consent, and access-grant mutations behind trusted Edge Functions or an equivalent server. Never accept role, guardian, organization, consent, or grant claims from browser-supplied IDs alone.
3. Implement authenticated, scoped API operations for profile/assessment/goal/career-plan reads and writes. Keep service-role credentials server-side only.
4. Implement consent withdrawal, export, and deletion as audited server workflows, including dependent records and any future object storage.
5. Add automated RLS/auth tests for unrelated guardians, unverified/revoked guardians, revoked/expired consent and grants, cross-organization coaches, missing scopes, anonymous users, export/deletion access, and authorized guardian/coaching reads.
6. Configure a project in the approved APAC region and run end-to-end tests against that project's RLS and auth configuration before changing the frontend's session-only status.

Until every prerequisite is complete and verified, this migration is design scaffolding only; it is not evidence that Supabase auth, storage, or persistence is live.
