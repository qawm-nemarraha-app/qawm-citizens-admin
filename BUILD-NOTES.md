# قوم نعمرها · Admin dashboard, build v0.9 (mock build with a clean data layer)

Static site, no build step, readable source (the only minified file is supabase.js, the vendored supabase-js library; replace it with the npm package in your own build). Open index.html through any static server. Mock login: any phone number + password `demo`.

## Data layer (what your backend team writes against)
- `data.js` is the only place a backend client is created. It reads `config.js` (MODE, SUPABASE_URL, SUPABASE_ANON_KEY, logo) and exposes `SB`.
- Every screen talks to `SB` only: a Supabase-style query builder (`from().select().eq().order().limit()`, `insert`, `update`, `delete`), `rpc(name,args)` and `auth.signInWithPassword/getSession/signOut`. No screen imports mock data or supabase directly.
- MODE `mock` (default, shipped): in-memory sample data (`mock.js` + `mockx.js`), no network. MODE `real` creates a supabase-js client from the public URL and anon key. The real mode is NOT wired, NOT tested and has never been run in this build. Only the anon key is in the config; no password, no service key.
- The full table/column contract is the comment at the top of `data.js`. Columns marked UI-only there are not in the backend schema you gave us.
- Auth contract the UI expects: email = digits as typed + `@qom-n3amerha.app`, password typed by the staff member, then `rpc('is_staff')` gates entry.

## Real vs mock screens
All screens are MOCK in this build (as agreed). Built: W41 login, W01 dashboard, W02 announcements list, W03 create/edit with preview, W04 slider, W05 notifications, W06 numbers, W07 map, W08 initiatives list, W09 initiative editor, W10 projects list, W11 project editor, W12-W17 volunteering (teams, tasks, members, attendance, hours, badges), W18 blood campaigns, W19 blood details, W20 ideas list, W21 idea details, W22 comments moderation, W23-W27 reports. Not built yet: W28-W40, W42-W44.

## Backend shapes applied (from your 19:16 answers)
project_stages(name, stage_date, status pending|in_progress|done, sort_order); vol_teams(name, leader_name); vol_members(team_id, user_id, joined_at); vol_attendance(task_id, user_id, qr_token, checked_in_at); vol_badges(user_id, badge, awarded_at, awarded_by); volunteer_tasks.team_id; idea_history(idea_id, status, note, changed_by, created_at); initiative_registrations (registered = rows with waitlisted=false); idea_votes (votes = row count); idea_comment_reports (flags = row count); idea_comments.hidden/hidden_by/hidden_at.
Idea status enum -> PDF labels (from the mobile page "مسار فكرتك" p41, in the PDF's order): new = قيد المراجعة, published = منشورة, studying = قيد الدراسة, needs_info = تحتاج توضيح, approved = معتمدة, became_project = تحولت لمشروع, implemented = منفذة, not_feasible = غير قابل للتنفيذ (needs a written reason, as the PDF says).
Derived in the UI from those tables: team member count, team month hours (approved hours in the last 30 days of the team's tasks), member hours/badges/last activity, badge holders.

## Still UI-only (no table or column in the schema you gave us, please tell us what to use)
- volunteer_tasks.registered and .hours (task sign-ups table not listed), volunteer_hours.proposed_by (who suggested the hours), vol_attendance.verified_by and "absent" state, blood_registrations.confirmed, idea_comment_reports.reason (the W22 "السبب" column), badge definitions (name + condition; W17 "وسام جديد" only adds to a session list), "منح يدوي" column.
- Comment "إبقاء" deletes the reports of that comment (needs a delete policy) , or tell us another way to dismiss reports.

## Logo, fonts, icons
- Logo: config `logo:'project'` default (plain seal in sidebar/login, gear-badge favicon). `'crest'` and `'pdf'` (gold box with the tree icon the PDF draws) stay available.
- Fonts found with pdffonts: NotoKufiArabic Bold/SemiBold/Medium; NotoSansArabic Regular/Medium/SemiBold/Bold/Black; LiberationSans and DejaVuSans only for symbols/Latin. Use in the frame: Kufi Bold for titles, brand, village name, avatar letter, KPI numbers, card titles; Sans Arabic SemiBold for table headers, buttons, chips, labels, sidebar section titles; Medium for sidebar items/filters/search; Regular for body and cells. Bundled in `fonts/` (OFL). 
- Icons: 56 icons in `icons.js` are the PDF's own vector paths.

## What is not PDF-exact yet
PDF frame chrome (browser bar, notes) not reproduced; exact filter/search widths and table spacing are close, not identical; W19 table is generated from 3 rows while the KPI numbers (48/41/7/32) are fixed sample values; sidebar shows 7 and 12 badges from sample data; W21/W22 and every list were compared visually on side-by-side sheets, not pixel-diffed. Not tested: real backend, small screens, keyboard use, Safari.

## Changes since v0.7
W09 plain value boxes and shorter description; tab bars larger with thicker underline; avatar bigger (no ring in the PDF); W19 phones forced LTR; W21 type sizes, pencil icon on the status select, timeline dots; W22; idea statuses use the PDF's eight labels; filter row and table card padding closer to the PDF; backend shapes above; data.js layer and MODE switch.
