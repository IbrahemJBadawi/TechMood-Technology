# ImpactMood v0.3 — Together. Greater Impact.
Arabic-first volunteer operations platform, TechMood Technology.
## Delivered on this branch
- Existing local demo, with mobile More navigation, calendar, resource library, impact report and safe CSV export.
- Expired initiatives cannot receive new applications; approval also checks capacity.
- Result indicators counted separately rather than summing incompatible units.
- More readable mobile text, focus rings, and touch targets.
- Isolated SQL baseline in ../impactmood-backend/schema.sql; NOT deployed or audited. Includes auth user references, tenant memberships, scoped RLS, per-volunteer tasks, review state, capacity checks, and derived XP.
## Safety
The local demo remains separate from production. Do not enter real or sensitive volunteer data. No sign-in, shared persistence or real verification is enabled in the demo.
## Sources (feature inspiration only, original implementation)
- Better Impact https://www.betterimpact.com/features — scheduling, volunteer profiles, hours and reports.
- CiviVolunteer https://github.com/civicrm/org.civicrm.volunteer — projects and volunteer coordination.
- OpenVolunteer https://openvolunteer.net/ — people, teams, shifts and recognition.
- UNV https://www.unv.org/ — remote and onsite volunteering.
- GrowthMood internal source — mobile nav, calendar, reports and isolated-tenant architecture.
- Supabase RLS https://supabase.com/docs/guides/database/postgres/row-level-security
No competitor source code copied.
## Release gates
1. Confirm separate Supabase organization/project and cost; never apply to unrelated TechMood production data.
2. Apply schema in isolated project; run cross-tenant and self-approval tests using multiple accounts, concurrent last-seat approvals, and review database advisors.
3. Connect authenticated frontend, onboarding/organization verification, invitations, calendar shifts, attendance, notifications, consent and retention; implement independent certificate verification and file storage.
4. Complete accessibility and mobile tests, performance/offline testing, backup and restoration; then pilot with real organizations.
## Verification
Syntax checking is not browser end-to-end testing. Preview deployment does not constitute production readiness.

## v0.5 Impact League
- Reviewed MentorMood's actual League.tsx, StudentHero.tsx and architecture.md in IbrahemJBadawi/techmood: metric/window/scope filters, podium, user's rank outside top ten, streak derived from work, not visits.
- ImpactMood adapts this to approved tasks and hours; points, streak, hours and tasks stay separate. Weeks start Monday, streak uses local calendar days and yesterday grace. Lifetime profile XP is separate from competitive work XP.
- Infinite level progression after level 7, by 1500 XP increments. Weekly personal challenges carry no bonus points.
- The 13 comparison participants are fictional, visibly marked, and computed for preview only; opt-out hides the local user's position. No real cross-account competition or quality ratings are enabled.
- Next production requirements: dedicated database, immutable approval event timestamps, explicit opt-in to display an alias, authenticated tenant-scoped aggregates, distinct activity dates, verified reviewer ratings, and tests for ties and self-approval. No public raw volunteer records.
- Local source tests: 10 checks for navigation, preview, demo label, scope, streak grace and deduplication, approved-only scoring, points, privacy, and infinite levels.
